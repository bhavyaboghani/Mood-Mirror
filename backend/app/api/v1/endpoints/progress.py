from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.schemas.progress import ProgressSaveRequest, ProgressResponse
from app.services.progress_service import save_progress, load_progress

router = APIRouter(prefix="/progress", tags=["progress"])

@router.post("/save", response_model=ProgressResponse)
async def save(payload: ProgressSaveRequest, db: AsyncSession = Depends(get_db)):
    return await save_progress(
        session_id = payload.session_id,
        chapter_id = payload.chapter_id,
        score      = payload.score,
        stars      = payload.stars,
        db         = db,
    )

@router.get("/{session_id}", response_model=ProgressResponse)
async def get_progress(session_id: str, db: AsyncSession = Depends(get_db)):
    return await load_progress(session_id, db)
