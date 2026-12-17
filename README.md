# ScienceNet

Aplikacja webowa do przeglądania zdjęć i artykułów z otwartych zasobów NASA. Frontend w Next.js pobiera dane z backendu w FastAPI, a ten z publicznych API NASA. Klucz API nie jest potrzebny.

## Funkcje

- **Archiwum NASA** (`/`): wyszukiwarka artykułów i zdjęć z licznikiem wszystkich trafień, popularnymi tematami, podglądem zdjęć i osobną stroną każdego artykułu.
- **APOD** (`/apod`): astronomiczne zdjęcie dnia NASA od 16 czerwca 1995, z datą, opisem i autorem. Zdjęcia wczytują się po 8, można je też wyszukać po dokładnej dacie albo po miesiącu i roku.
- **O nas** (`/o-nas`) i **Kontakt** (`/kontakt`). Formularz kontaktowy sprawdza dane, ale nie wysyła jeszcze wiadomości: zapisuje je tylko w logach serwera.

## Technologie

| Część | Technologie |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Backend | Python, FastAPI, Pydantic, HTTPX |
| Jakość kodu | ESLint, Black, Flake8, pytest, mutmut |

## Uruchomienie

Potrzebujesz Node.js 20.9 lub nowszego oraz Pythona 3.13 lub nowszego. Backend i frontend działają równocześnie, każdy w osobnym terminalu.

Pobierz projekt:

```bash
git clone https://github.com/kcha01/ScienceNet.git
cd ScienceNet
```

### 1. Backend

Windows (PowerShell):

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
fastapi dev main.py
```

Linux i macOS:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
fastapi dev main.py
```

Backend działa pod adresem http://127.0.0.1:8000, a interaktywna dokumentacja API pod http://127.0.0.1:8000/docs.

### 2. Frontend

W drugim terminalu, w głównym folderze projektu:

```bash
cd frontend/my-app
npm install
npm run dev
```

Strona działa pod adresem http://localhost:3000.

Frontend szuka backendu pod adresem `http://127.0.0.1:8000`. Jeśli uruchamiasz backend gdzie indziej, zmień `BACKEND_URL` w pliku `frontend/my-app/app/model/BackendRepository.ts`.

## API

| Metoda i ścieżka | Opis |
| --- | --- |
| `GET /nasa/articles?q=Supernova` | Artykuły NASA dla podanej frazy i łączna liczba trafień |
| `GET /nasa/articles/{nasa_id}` | Pojedynczy artykuł NASA |
| `GET /apod?start_date=2026-09-01&end_date=2026-09-30` | Do 8 zdjęć APOD z zakresu dat, od najnowszego |
| `GET /articles`, `POST /articles` | Lista przykładowych artykułów i dodawanie nowego |
| `PUT /articles/{article_id}`, `DELETE /articles/{article_id}` | Zmiana i usunięcie przykładowego artykułu |

- Obie daty w `/apod` są opcjonalne. Kolejną porcję zdjęć pobierzesz, podając `next_end_date` z odpowiedzi jako `end_date`.
- Przykładowe artykuły z `/articles` są trzymane w pamięci i wracają do stanu początkowego po restarcie backendu.
- Gdy NASA nie odpowiada, API zwraca błąd `502`.

## Struktura projektu

```text
backend/
  main.py            aplikacja FastAPI, artykuły i wyszukiwarka NASA
  apod.py            zdjęcia APOD
  test_*.py          testy
frontend/my-app/app/
  nasa/              archiwum NASA (model i widoki)
  apod/              zakładka APOD (model i widoki)
  o-nas/, kontakt/   pozostałe podstrony
  components/        wspólne elementy interfejsu
  model/             wspólny dostęp do backendu
  api/               endpointy Next.js dla przeglądarki
```

## Testy i kontrola kodu

Backend, w folderze `backend` z aktywnym środowiskiem `.venv`:

```bash
pytest
black --check --line-length 79 main.py apod.py test_main.py test_apod.py
flake8 main.py apod.py test_main.py test_apod.py
```

Frontend, w folderze `frontend/my-app`:

```bash
npm run lint
npm run build
```

## Źródła danych

- [NASA Image and Video Library](https://images.nasa.gov/)
- [Astronomy Picture of the Day](https://apod.nasa.gov/)

ScienceNet nie jest oficjalnym serwisem NASA. Część zdjęć APOD jest chroniona prawami autorskimi ich twórców, dlatego przed użyciem zdjęcia sprawdź podanego autora.
