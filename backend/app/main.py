from fastapi import FastAPI
from app.core.config import settings
from app.api.routers import offers, influencers
from app.core.database import engine, Base

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title=settings.PROJECT_NAME)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(offers.router, prefix="/offers", tags=["offers"])
app.include_router(influencers.router, prefix="/influencers", tags=["influencers"])

@app.get("/")
def start():
    return {"message": "Adcash Platform API"}
