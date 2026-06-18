import uuid
from datetime import datetime
from sqlalchemy import String, Boolean, Integer, DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base

class Progress(Base):
    __tablename__  = "progress"
    __table_args__ = (UniqueConstraint("session_id", "chapter_id"),)

    id:           Mapped[str]           = mapped_column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    session_id:   Mapped[str]           = mapped_column(String, ForeignKey("sessions.id", ondelete="CASCADE"))
    chapter_id:   Mapped[str]           = mapped_column(String(50))
    completed:    Mapped[bool]          = mapped_column(Boolean, default=False)
    score:        Mapped[int]           = mapped_column(Integer, default=0)
    stars:        Mapped[int]           = mapped_column(Integer, default=0)
    completed_at: Mapped[datetime|None] = mapped_column(DateTime, nullable=True)

    session = relationship("Session", back_populates="progress")
