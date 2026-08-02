"""
Aetheria Weather App — FastAPI backend (in-memory version)

No database required. All data (favorites, cities) lives in Python
lists/dicts while the server is running, and resets when the server
restarts. This is meant for local development and testing only.
"""

from typing import List

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Aetheria Weather API (in-memory)")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CITIES_DB = {
    "new-york": {"id": "new-york", "name": "New York", "country": "United States", "tempC": 22, "tempF": 72, "condition": "Partly Cloudy"},
    "tokyo": {"id": "tokyo", "name": "Tokyo", "country": "Japan", "tempC": 28, "tempF": 82, "condition": "Sunny"},
    "london": {"id": "london", "name": "London", "country": "United Kingdom", "tempC": 16, "tempF": 61, "condition": "Light Rain"},
}

FAVORITES_DB: List[dict] = []


class FavoriteCity(BaseModel):
    city_id: str
    name: str
    country: str


class SearchQuery(BaseModel):
    query: str


@app.get("/api/health")
async def health_check():
    return {"status": "ok", "storage": "in-memory"}


@app.get("/api/cities/{city_id}")
async def get_city_weather(city_id: str):
    city = CITIES_DB.get(city_id)
    if not city:
        raise HTTPException(status_code=404, detail="City not found")
    return city


@app.get("/api/favorites", response_model=List[FavoriteCity])
async def list_favorites():
    return FAVORITES_DB


@app.post("/api/favorites")
async def add_favorite(fav: FavoriteCity):
    if any(f["city_id"] == fav.city_id for f in FAVORITES_DB):
        return {"message": "Already in favorites"}
    FAVORITES_DB.append(fav.dict())
    return {"message": "Added to favorites"}


@app.delete("/api/favorites/{city_id}")
async def remove_favorite(city_id: str):
    global FAVORITES_DB
    before = len(FAVORITES_DB)
    FAVORITES_DB = [f for f in FAVORITES_DB if f["city_id"] != city_id]
    if len(FAVORITES_DB) == before:
        raise HTTPException(status_code=404, detail="Favorite not found")
    return {"message": "Removed from favorites"}


@app.post("/api/search")
async def search_cities(payload: SearchQuery):
    q = payload.query.lower()
    results = [
        city for city in CITIES_DB.values()
        if q in city["name"].lower() or q in city["country"].lower()
    ]
    return results


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("server:app", host="0.0.0.0", port=8000, reload=True)