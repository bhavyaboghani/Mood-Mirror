from pydantic import BaseModel, Field, field_validator

class SentimentRequest(BaseModel):
    text: str = Field(..., min_length=3, max_length=2000)

    @field_validator("text")
    @classmethod
    def strip_text(cls, v: str) -> str:
        return v.strip()

class WordScore(BaseModel):
    word:      str
    score:     float
    sentiment: str   # "positive" | "negative" | "neutral"

class SentimentScores(BaseModel):
    pos: float
    neg: float
    neu: float

class TextBlobResult(BaseModel):
    polarity:      float
    subjectivity:  float
    sentiment:     str

class SentimentResponse(BaseModel):
    sentiment:    str            # "positive" | "negative" | "neutral"
    compound:     float
    scores:       SentimentScores
    word_scores:  list[WordScore]
    textblob:     TextBlobResult
    label:        str            # "Radiant" | "Warm" | etc.
    emoji:        str
    confidence:   int            # 0–100
    explanation:  str
