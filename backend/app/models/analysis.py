import uuid
from datetime import datetime
from sqlalchemy import String, Text, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base

class AnalysisHistory(Base):
    __tablename__ = "analysis_history"

    id:                Mapped[str]      = mapped_column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    session_id:        Mapped[str]      = mapped_column(String, ForeignKey("sessions.id", ondelete="CASCADE"))
    input_text:        Mapped[str]      = mapped_column(Text)
    compound:          Mapped[float]    = mapped_column(Float)
    overall_sentiment: Mapped[str]      = mapped_column(String(20))
    vader_scores:      Mapped[dict]     = mapped_column(JSON, default=dict)
    textblob_scores:   Mapped[dict]     = mapped_column(JSON, default=dict)
    word_scores:       Mapped[list]     = mapped_column(JSON, default=list)
    created_at:        Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    session = relationship("Session", back_populates="analyses")
