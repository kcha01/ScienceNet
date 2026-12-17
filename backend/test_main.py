from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_root_returns_greeting_json():
    response = client.get("/")

    assert response.status_code == 200
    assert response.headers["content-type"] == "application/json"
    assert response.json() == {"message": "witaj świecie"}


def test_articles_returns_article_list_json():
    response = client.get("/articles")

    assert response.status_code == 200
    assert response.headers["content-type"] == "application/json"
    assert response.json() == [
        {
            "title": "Pierwsze kroki z FastAPI",
            "content": "FastAPI to nowoczesny framework do budowy API "
            "w Pythonie. Pozwala szybko tworzyć endpointy zwracające dane "
            "w formacie JSON.",
        }
    ]
