from datetime import datetime
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.progress import Progress
from app.models.session  import Session
from app.schemas.progress import ProgressResponse, ChapterProgress

async def ensure_session(session_id: str, db: AsyncSession) -> Session:
    result = await db.execute(select(Session).where(Session.id == session_id))
    session = result.scalar_one_or_none()
    if not session:
        session = Session(id=session_id)
        db.add(session)
        await db.flush()
    return session

async def save_progress(
    session_id: str,
    chapter_id: str,
    score: int,
    stars: int,
    db: AsyncSession,
) -> ProgressResponse:
    await ensure_session(session_id, db)

    result = await db.execute(
        select(Progress).where(
            Progress.session_id == session_id,
            Progress.chapter_id == chapter_id,
        )
    )
    progress = result.scalar_one_or_none()

    if progress:
        progress.score     = max(progress.score, score)
        progress.stars     = max(progress.stars, stars)
        progress.completed = True
        progress.completed_at = datetime.utcnow()
    else:
        progress = Progress(
            session_id   = session_id,
            chapter_id   = chapter_id,
            score        = score,
            stars        = stars,
            completed    = True,
            completed_at = datetime.utcnow(),
        )
        db.add(progress)

    await db.flush()
    return await load_progress(session_id, db)

async def load_progress(session_id: str, db: AsyncSession) -> ProgressResponse:
    result = await db.execute(
        select(Progress).where(Progress.session_id == session_id)
    )
    rows = result.scalars().all()

    chapters = [
        ChapterProgress(
            chapter_id = r.chapter_id,
            completed  = r.completed,
            score      = r.score,
            stars      = r.stars,
        )
        for r in rows
    ]
    total_score = sum(c.score for c in chapters)

    return ProgressResponse(
        session_id  = session_id,
        chapters    = chapters,
        total_score = total_score,
    )
