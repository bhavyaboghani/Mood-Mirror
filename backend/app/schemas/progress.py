from pydantic import BaseModel

class ProgressSaveRequest(BaseModel):
    session_id: str
    chapter_id: str
    score:      int = 0
    stars:      int = 0

class ChapterProgress(BaseModel):
    chapter_id: str
    completed:  bool
    score:      int
    stars:      int

class ProgressResponse(BaseModel):
    session_id: str
    chapters:   list[ChapterProgress]
    total_score: int
