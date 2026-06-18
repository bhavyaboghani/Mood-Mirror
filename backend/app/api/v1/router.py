from fastapi import APIRouter
from app.api.v1.endpoints.sentiment import router as sentiment_router

api_router = APIRouter(prefix="/api/v1")

# Core — always available (no DB needed)
api_router.include_router(sentiment_router)

# Optional — only included if DATABASE_URL is set
from app.config import get_settings
settings = get_settings()

if settings.DATABASE_URL:
    try:
        from app.api.v1.endpoints.progress import router as progress_router
        from app.api.v1.endpoints.sessions import router as sessions_router
        api_router.include_router(progress_router)
        api_router.include_router(sessions_router)
    except ImportError:
        pass  # DB drivers not installed — skip gracefully
