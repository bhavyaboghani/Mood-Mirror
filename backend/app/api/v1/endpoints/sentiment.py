from fastapi import APIRouter
from app.schemas.sentiment import SentimentRequest, SentimentResponse
from app.services.sentiment_service import analyze_text

router = APIRouter(prefix="/sentiment", tags=["Sentiment Analysis"])

@router.post(
    "/analyze",
    response_model=SentimentResponse,
    summary="Analyze sentiment of any text",
    description="""
    Analyzes the emotional tone of input text using two independent NLP engines:

    - **VADER** — optimized for social media, reviews, and informal text
    - **TextBlob** — classical NLP, better for longer formal text

    Returns compound score, word-level scores, confidence, and a kid-friendly explanation.
    **No authentication or database required.**
    """,
)
async def analyze(payload: SentimentRequest):
    return analyze_text(payload.text)


@router.post(
    "/words",
    response_model=SentimentResponse,
    summary="Word-level sentiment breakdown",
    description="Same as /analyze — word_scores field contains per-word sentiment charges.",
)
async def word_analysis(payload: SentimentRequest):
    return analyze_text(payload.text)
