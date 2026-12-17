from datetime import date, timedelta
from functools import partial

import httpx
import pytest
from fastapi.testclient import TestClient

from main import app

client = TestClient(app)

ONE_DAY_URL = "/apod?start_date=2026-12-10&end_date=2026-12-10"

IMAGE_PATH = "science/cds/apod/apod/2026/december/Nebula.jpg"
IMAGE_URL = f"https://assets.science.nasa.gov/content/dam/{IMAGE_PATH}"


def nasa_entry(day: str, **changes) -> dict:
    return {
        "date": day,
        "title": "Stars &amp; Dust",
        "permalink": f"https://science.nasa.gov/apod-{day}/",
        "media_type": "image",
        "explanation": "<strong>Explanation:</strong> A <a href='#'>star</a>"
        "<br>is <a>born</a> . <b>Tomorrow's picture:</b> space bees",
        "credit": "<b>Credit &amp; Copyright:</b> Jan Kos ( <a>ESA</a> )",
        "hdurl": IMAGE_URL,
        "basic_html": "<!doctype html>",
    } | changes


class FakeNasa:
    """Stands in for the NASA server and records the requested days."""

    def __init__(self):
        self.requested: list[str] = []
        self.timeouts: list[float | None] = []
        self.missing: set[str] = set()
        self.changes: dict = {}
        self.failure: httpx.Response | Exception | None = None

    def __call__(self, request: httpx.Request) -> httpx.Response:
        code = request.url.path.removeprefix("/wp-json/wp/v2/apod-basic/")
        century = "19" if code >= "95" else "20"
        day = f"{century}{code[:2]}-{code[2:4]}-{code[4:]}"
        self.requested.append(day)
        self.timeouts.append(request.extensions["timeout"]["read"])
        if isinstance(self.failure, Exception):
            raise self.failure
        if self.failure:
            return self.failure
        if day in self.missing:
            return httpx.Response(404, json={"code": "apod_basic_not_found"})
        return httpx.Response(200, json=nasa_entry(day, **self.changes))


@pytest.fixture
def nasa(monkeypatch) -> FakeNasa:
    fake = FakeNasa()
    transport = httpx.MockTransport(fake)
    monkeypatch.setattr(
        httpx, "AsyncClient", partial(httpx.AsyncClient, transport=transport)
    )
    return fake


def get_dates(body: dict) -> list[str]:
    return [entry["date"] for entry in body["entries"]]


def test_entry_is_cleaned_and_resized(nasa):
    response = client.get(ONE_DAY_URL)

    assert response.status_code == 200
    assert response.json() == {
        "entries": [
            {
                "date": "2026-12-10",
                "title": "Stars & Dust",
                "media_type": "image",
                "explanation": "A star is born.",
                "credit": "Jan Kos (ESA)",
                "image_url": "https://assets.science.nasa.gov/dynamicimage/"
                f"assets/{IMAGE_PATH}?w=1600&fit=clip",
                "page_url": "https://science.nasa.gov/apod-2026-12-10/",
            }
        ],
        "next_end_date": None,
    }


def test_credit_without_label_is_kept(nasa):
    nasa.changes = {"credit": "Image: NASA; Processing: Jan Kos"}

    body = client.get(ONE_DAY_URL).json()

    assert body["entries"][0]["credit"] == "Image: NASA; Processing: Jan Kos"


@pytest.mark.parametrize(
    "url", ["https://assets.science.nasa.gov/misc/news-thumbnail.png", ""]
)
def test_placeholder_logo_is_not_an_image(nasa, url):
    nasa.changes = {"hdurl": url}

    body = client.get(ONE_DAY_URL).json()

    assert body["entries"][0]["image_url"] is None


def test_returns_eight_newest_days_and_next_cursor(nasa):
    body = client.get("/apod?end_date=2026-12-10").json()

    assert get_dates(body) == [f"2026-12-{day:02}" for day in range(10, 2, -1)]
    assert body["next_end_date"] == "2026-12-02"


def test_range_shorter_than_batch_has_no_next(nasa):
    body = client.get("/apod?start_date=2022-02-01&end_date=2022-02-04").json()

    assert get_dates(body) == [f"2022-02-0{day}" for day in (4, 3, 2, 1)]
    assert body["next_end_date"] is None


def test_next_cursor_may_be_the_first_day_of_the_range(nasa):
    body = client.get("/apod?start_date=2022-02-01&end_date=2022-02-09").json()

    assert body["next_end_date"] == "2022-02-01"


def test_missing_days_are_filled_with_older_ones(nasa):
    nasa.missing = {"2026-12-10", "2026-12-07"}

    body = client.get("/apod?end_date=2026-12-10").json()

    assert get_dates(body) == [
        "2026-12-09",
        "2026-12-08",
        "2026-12-06",
        "2026-12-05",
        "2026-12-04",
        "2026-12-03",
        "2026-12-02",
        "2026-12-01",
    ]
    assert body["next_end_date"] == "2026-11-30"


def test_missing_exact_day_gives_empty_result(nasa):
    nasa.missing = {"1995-06-17"}

    body = client.get("/apod?start_date=1995-06-17&end_date=1995-06-17").json()

    assert body == {"entries": [], "next_end_date": None}


def test_archive_starts_on_first_apod(nasa):
    body = client.get("/apod?start_date=1990-01-01&end_date=1995-06-17").json()

    assert get_dates(body) == ["1995-06-17", "1995-06-16"]
    assert body["next_end_date"] is None


def test_defaults_to_today(nasa):
    body = client.get("/apod").json()

    assert get_dates(body)[0] == date.today().isoformat()


def test_future_days_are_never_requested(nasa):
    today = date.today()
    tomorrow = today + timedelta(days=1)

    body = client.get(f"/apod?start_date={today}&end_date=2090-01-01").json()
    future = client.get(f"/apod?start_date={tomorrow}").json()

    assert get_dates(body) == [today.isoformat()]
    assert future == {"entries": [], "next_end_date": None}
    assert nasa.requested == [today.isoformat()]


def test_slow_nasa_server_gets_enough_time(nasa):
    client.get(ONE_DAY_URL)

    assert nasa.timeouts == [40]


def test_invalid_date_is_rejected(nasa):
    assert client.get("/apod?end_date=banana").status_code == 422
    assert nasa.requested == []


@pytest.mark.parametrize(
    "failure",
    [
        httpx.Response(503, text="upstream connect error"),
        httpx.Response(404, json={"code": "rest_no_route"}),
        httpx.Response(404, text="<html>"),
        httpx.Response(200, text="<html>"),
        httpx.Response(200, json={"date": "2026-12-10"}),
        httpx.ReadTimeout("slow"),
    ],
)
def test_nasa_failure_gives_502(nasa, failure):
    nasa.failure = failure

    response = client.get(ONE_DAY_URL)

    assert response.status_code == 502
    assert response.json() == {"detail": "APOD NASA jest niedostępne"}
