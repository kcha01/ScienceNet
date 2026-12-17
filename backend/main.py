from typing import Annotated

import httpx
from fastapi import FastAPI, HTTPException, Path, Query
from pydantic import BaseModel

from apod import router as apod_router

# Główna instancja aplikacji FastAPI, do której podpinane są endpointy.
app = FastAPI()
app.include_router(apod_router)

# Komunikat zwracany, gdy artykuł o podanym indeksie nie istnieje.
ARTICLE_NOT_FOUND = "Nie znaleziono artykułu"

# Adres wyszukiwarki NASA Image and Video Library.
NASA_SEARCH_URL = "https://images-api.nasa.gov/search"

# Komunikat zwracany, gdy API NASA nie odpowiada poprawnie.
NASA_UNAVAILABLE = "API NASA jest niedostępne"


# Model artykułu: Pydantic sprawdza, czy dane z żądania mają tytuł i treść.
class Article(BaseModel):
    title: str
    content: str


# Model artykułu z NASA: wybrane pola z sekcji "data" i pierwszy link
# (miniatura) z sekcji "links" każdego elementu wyników wyszukiwania.
class NasaArticle(BaseModel):
    nasa_id: str
    title: str
    description: str | None = None
    date_created: str
    image_url: str | None = None


# Wynik wyszukiwania: łączna liczba trafień w NASA (total_hits) oraz
# artykuły z pierwszej strony wyników.
class NasaSearchResult(BaseModel):
    total_hits: int
    articles: list[NasaArticle]


# Lista artykułów trzymana w pamięci (po restarcie serwera wraca do stanu
# początkowego). Na start zawiera jeden przykładowy artykuł.
articles: list[Article] = [
    Article(
        title="Pierwsze kroki z FastAPI",
        content="FastAPI to nowoczesny framework do budowy API w Pythonie. "
        "Pozwala szybko tworzyć endpointy zwracające dane w formacie JSON.",
    )
]

# Typ identyfikatora artykułu: indeks w liście pobierany ze ścieżki URL.
# ge=0 odrzuca ujemne indeksy, aby np. -1 nie wskazywało ostatniego elementu.
ArticleId = Annotated[int, Path(ge=0)]


# GET / – zwraca powitanie w formacie JSON.
@app.get("/")
def read_root():
    return {"message": "witaj świecie"}


# GET /articles – zwraca listę wszystkich artykułów (Read).
@app.get("/articles")
def read_articles() -> list[Article]:
    return articles


# POST /articles – dodaje nowy artykuł na koniec listy metodą append (Create).
@app.post("/articles", status_code=201)
def create_article(article: Article) -> Article:
    articles.append(article)
    return article


# PUT /articles/{article_id} – podmienia artykuł o podanym indeksie (Update).
# Gdy indeks jest poza listą, zwraca błąd 404.
@app.put("/articles/{article_id}")
def update_article(article_id: ArticleId, article: Article) -> Article:
    try:
        articles[article_id] = article
    except IndexError:
        raise HTTPException(status_code=404, detail=ARTICLE_NOT_FOUND)
    return article


# DELETE /articles/{article_id} – usuwa artykuł metodą pop i zwraca go
# (Delete). Gdy indeks jest poza listą, zwraca błąd 404.
@app.delete("/articles/{article_id}")
def delete_article(article_id: ArticleId) -> Article:
    try:
        return articles.pop(article_id)
    except IndexError:
        raise HTTPException(status_code=404, detail=ARTICLE_NOT_FOUND)


# Wysyła zapytanie do wyszukiwarki NASA i zwraca sekcję "collection"
# odpowiedzi. Gdy API NASA zawiedzie, zgłasza błąd 502.
async def search_nasa(params: dict[str, str]) -> dict:
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(NASA_SEARCH_URL, params=params)
            response.raise_for_status()
    except httpx.HTTPError:
        raise HTTPException(status_code=502, detail=NASA_UNAVAILABLE)
    return response.json()["collection"]


# Zamienia jeden element wyników NASA na NasaArticle.
def to_nasa_article(item: dict) -> NasaArticle:
    return NasaArticle(
        **item["data"][0],
        image_url=item.get("links", [{}])[0].get("href"),
    )


# GET /nasa/articles?q=Supernova – wyszukuje artykuły w API NASA i zwraca
# łączną liczbę trafień oraz listę NasaArticle.
@app.get("/nasa/articles")
async def read_nasa_articles(
    q: Annotated[str, Query(min_length=1)] = "Supernova",
) -> NasaSearchResult:
    collection = await search_nasa({"q": q})
    return NasaSearchResult(
        total_hits=collection["metadata"]["total_hits"],
        articles=[to_nasa_article(item) for item in collection["items"]],
    )


# GET /nasa/articles/{nasa_id} – zwraca pojedynczy artykuł NASA.
# Gdy artykuł o podanym nasa_id nie istnieje, zwraca błąd 404.
@app.get("/nasa/articles/{nasa_id}")
async def read_nasa_article(nasa_id: str) -> NasaArticle:
    collection = await search_nasa({"nasa_id": nasa_id})
    if not collection["items"]:
        raise HTTPException(status_code=404, detail=ARTICLE_NOT_FOUND)
    return to_nasa_article(collection["items"][0])
