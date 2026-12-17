import asyncio
import html
import re
from datetime import date, timedelta

import httpx
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/apod")

# Official successor of the retired api.nasa.gov/planetary/apod. It needs no
# key, but it ignores date ranges, so every day is requested separately.
APOD_URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic"
APOD_UNAVAILABLE = "APOD NASA jest niedostępne"
NOT_FOUND_CODE = "apod_basic_not_found"

FIRST_DAY = date(1995, 6, 16)
ONE_DAY = timedelta(days=1)
BATCH_SIZE = 8

# NASA sometimes needs over 20 seconds to answer for a day it has not cached.
TIMEOUT_SECONDS = 40

# Logo that NASA serves in place of a missing photo.
PLACEHOLDER_FILE = "news-thumbnail"

LINE_BREAK = re.compile(r"<br[^>]*>")
TAG = re.compile(r"<[^>]+>")
STRAY_SPACE = re.compile(r"\s+(?=[.,;!?)])|(?<=\()\s+")
EXPLANATION_LABEL = re.compile(r"^Explanation:\s*")
NEXT_PICTURE_TEASER = re.compile(r"\s*Tomorrow.s picture:.*$")
CREDIT_LABEL = re.compile(r"^[^:]*(Credit|Copyright)[^:]*:\s*")


class ApodEntry(BaseModel):
    date: date
    title: str
    media_type: str
    explanation: str
    credit: str
    image_url: str | None
    page_url: str


# Up to BATCH_SIZE entries, newest first. Passing next_end_date as end_date
# gives the following batch; null means that the range is exhausted.
class ApodBatch(BaseModel):
    entries: list[ApodEntry]
    next_end_date: date | None


def to_plain_text(markup: str) -> str:
    text = TAG.sub("", LINE_BREAK.sub(" ", markup))
    text = " ".join(html.unescape(text).split())
    return STRAY_SPACE.sub("", text)


# NASA's image server scales photos down; originals can exceed 10 MB.
def to_image_url(source: str) -> str | None:
    if not source or PLACEHOLDER_FILE in source:
        return None
    path = source.replace("/content/dam/", "/dynamicimage/assets/")
    return f"{path}?w=1600&fit=clip"


def to_entry(data: dict) -> ApodEntry:
    explanation = EXPLANATION_LABEL.sub("", to_plain_text(data["explanation"]))
    return ApodEntry(
        date=data["date"],
        title=to_plain_text(data["title"]),
        media_type=data["media_type"],
        explanation=NEXT_PICTURE_TEASER.sub("", explanation),
        credit=CREDIT_LABEL.sub("", to_plain_text(data["credit"])),
        image_url=to_image_url(data["hdurl"]),
        page_url=data["permalink"],
    )


# Returns None for a day without a picture.
async def fetch_day(client: httpx.AsyncClient, day: date) -> ApodEntry | None:
    response = await client.get(f"{APOD_URL}/{day:%y%m%d}")
    data = response.json()
    if response.status_code == 404 and data["code"] == NOT_FOUND_CODE:
        return None
    response.raise_for_status()
    return to_entry(data)


# Walks back from end_date and replaces days without a picture with older ones.
async def fetch_batch(start_date: date, end_date: date) -> ApodBatch:
    entries: list[ApodEntry] = []
    day = end_date
    async with httpx.AsyncClient(timeout=TIMEOUT_SECONDS) as client:
        while day >= start_date and len(entries) < BATCH_SIZE:
            count = min(BATCH_SIZE - len(entries), (day - start_date).days + 1)
            days = [day - ONE_DAY * offset for offset in range(count)]
            found = await asyncio.gather(*(fetch_day(client, d) for d in days))
            entries += [entry for entry in found if entry]
            day -= ONE_DAY * count
    next_end_date = day if day >= start_date else None
    return ApodBatch(entries=entries, next_end_date=next_end_date)


# GET /apod?start_date=2026-09-01&end_date=2026-09-30
@router.get("")
async def read_apod(
    start_date: date = FIRST_DAY, end_date: date | None = None
) -> ApodBatch:
    today = date.today()
    try:
        return await fetch_batch(
            max(start_date, FIRST_DAY), min(end_date or today, today)
        )
    except (httpx.HTTPError, ValueError, KeyError):
        raise HTTPException(status_code=502, detail=APOD_UNAVAILABLE)
