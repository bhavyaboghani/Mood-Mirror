from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    APP_NAME: str  = "Mood Mirror API"
    VERSION:  str  = "1.0.0"
    DEBUG:    bool = False

    # Database is optional — app runs without it
    DATABASE_URL: str = ""

    CORS_ORIGINS: list = [
        "http://localhost:3000",
        "http://localhost:5173",
        "https://mood-mirror.vercel.app",
    ]

    class Config:
        env_file = ".env"
        extra    = "ignore"

@lru_cache()
def get_settings() -> Settings:
    return Settings()
