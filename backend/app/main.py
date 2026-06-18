import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from starlette.middleware.base import BaseHTTPMiddleware

from app.config import get_settings
from app.api.v1.router import api_router
from app.core.middleware import logging_middleware

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s · %(name)s · %(levelname)s · %(message)s",
)
logger   = logging.getLogger("mood_mirror")
settings = get_settings()

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info(f"🪞 Mood Mirror API starting — v{settings.VERSION}")
    # Download NLTK data for TextBlob on first boot
    try:
        import nltk
        nltk.download("punkt",                      quiet=True)
        nltk.download("averaged_perceptron_tagger", quiet=True)
        nltk.download("punkt_tab",                  quiet=True)
        logger.info("✅ NLTK data ready")
    except Exception as e:
        logger.warning(f"NLTK download warning: {e}")
    yield
    logger.info("🪞 Mood Mirror API shut down")


app = FastAPI(
    title       = settings.APP_NAME,
    version     = settings.VERSION,
    description = "Dual-engine sentiment analysis API (VADER + TextBlob) — no database required",
    lifespan    = lifespan,
    docs_url    = "/docs",
    redoc_url   = "/redoc",
)

# ── Middleware ────────────────────────────────────────────────────
app.add_middleware(BaseHTTPMiddleware, dispatch=logging_middleware)
app.add_middleware(GZipMiddleware, minimum_size=500)
app.add_middleware(
    CORSMiddleware,
    allow_origins     = settings.CORS_ORIGINS,
    allow_credentials = True,
    allow_methods     = ["*"],
    allow_headers     = ["*"],
)

# ── Routes ────────────────────────────────────────────────────────
app.include_router(api_router)

@app.get("/", tags=["health"])
async def root():
    return {
        "name":    settings.APP_NAME,
        "version": settings.VERSION,
        "status":  "operational",
        "docs":    "/docs",
        "note":    "Database is optional. Sentiment analysis runs without it.",
    }

@app.get("/health", tags=["health"])
async def health():
    return {"status": "healthy"}
