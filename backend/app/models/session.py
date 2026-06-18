import uuid
from datetime import datetime
from sqlalchemy import String, DateTime, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base

class Session(Base):
    __tablename__ = "sessions"

    id:          Mapped[str]      = mapped_column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    created_at:  Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    last_active: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    metadata_:   Mapped[dict]     = mapped_column("metadata", JSON, default=dict)

    progress  = relationship("Progress",       back_populates="session", cascade="all, delete-orphan")
    analyses  = relationship("AnalysisHistory",back_populates="session", cascade="all, delete-orphan")
