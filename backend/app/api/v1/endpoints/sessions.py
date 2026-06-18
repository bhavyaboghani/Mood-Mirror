import uuid
from datetime import datetime
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.models.session import Session
from app.schemas.session import SessionResponse

router = APIRouter(prefix="/sessions", tags=["sessions"])

@router.post("/create", response_model=SessionResponse)
async def create_session(db: AsyncSession = Depends(get_db)):
    session = Session(id=str(uuid.uuid4()))
    db.add(session)
    await db.flush()
    return SessionResponse(session_id=session.id, created_at=session.created_at)
