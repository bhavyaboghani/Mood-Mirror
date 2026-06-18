import re
import math
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
from textblob import TextBlob
from app.schemas.sentiment import (
    SentimentResponse, SentimentScores, WordScore, TextBlobResult
)

_analyzer = SentimentIntensityAnalyzer()

# ── Label mapping ────────────────────────────────────────────────
LABELS = [
    ( 0.60,  "Radiant",  "✨"),
    ( 0.30,  "Warm",     "😊"),
    ( 0.05,  "Pleasant", "🙂"),
    (-0.05,  "Balanced", "😐"),
    (-0.30,  "Cool",     "😕"),
    (-0.60,  "Heavy",    "😞"),
    (-math.inf, "Stormy","⛈️"),
]

def _get_label(compound: float) -> tuple[str, str]:
    for threshold, label, emoji in LABELS:
        if compound >= threshold:
            return label, emoji
    return "Stormy", "⛈️"

def _classify(compound: float) -> str:
    if compound >= 0.05:  return "positive"
    if compound <= -0.05: return "negative"
    return "neutral"

def _word_sentiment(score: float) -> str:
    if score > 0.05:  return "positive"
    if score < -0.05: return "negative"
    return "neutral"

# ── Word-level scoring ───────────────────────────────────────────
def _score_words(text: str) -> list[WordScore]:
    # Tokenize — keep only alpha words
    tokens = re.findall(r"[a-zA-Z']+", text)
    seen   = set()
    results = []

    for token in tokens:
        clean = token.lower().strip("'")
        if clean in seen or len(clean) < 2:
            continue
        seen.add(clean)

        scores = _analyzer.polarity_scores(clean)
        compound = scores["compound"]

        # Skip words with no sentiment signal
        if abs(compound) < 0.001:
            continue

        results.append(WordScore(
            word      = clean,
            score     = round(compound, 4),
            sentiment = _word_sentiment(compound),
        ))

    return sorted(results, key=lambda w: abs(w.score), reverse=True)

# ── Explanation builder ──────────────────────────────────────────
def _build_explanation(
    sentiment: str,
    word_scores: list[WordScore],
    compound: float,
) -> str:
    pos_words = [w.word for w in word_scores if w.score > 0.1][:3]
    neg_words = [w.word for w in word_scores if w.score < -0.1][:3]

    if sentiment == "positive":
        if pos_words:
            words = '", "'.join(pos_words)
            return (
            f'Words like "{words}" carry strong positive energy, '
            f'pushing the overall score to {compound:+.3f}.'
        )
        return "The overall tone of this text is positive — even without obvious emotional words."

    if sentiment == "negative":
        if neg_words:
            words = '", "'.join(neg_words)
            return (
            f'Words like "{words}" anchor this text in negative sentiment, '
            f'resulting in a score of {compound:+.3f}.'
        )
        return "The overall tone feels negative, even if individual words seem mild."

    if pos_words and neg_words:
        return (f"Mixed signals: \"{pos_words[0]}\" pulls positive while "
                f"\"{neg_words[0]}\" pulls negative — they nearly cancel out.")
    return "No strong emotional words detected. This text reads as factual and neutral."

# ── Confidence calculation ───────────────────────────────────────
def _confidence(scores: dict) -> int:
    best = max(scores["pos"], scores["neg"], scores["neu"])
    return round(best * 100)

# ── Main service function ────────────────────────────────────────
def analyze_text(text: str) -> SentimentResponse:
    text = text.strip()

    # VADER
    vader_raw  = _analyzer.polarity_scores(text)
    compound   = round(vader_raw["compound"], 4)
    sentiment  = _classify(compound)
    label, emoji = _get_label(compound)

    scores = SentimentScores(
        pos=round(vader_raw["pos"], 4),
        neg=round(vader_raw["neg"], 4),
        neu=round(vader_raw["neu"], 4),
    )

    # TextBlob
    blob = TextBlob(text)
    tb_polarity    = round(blob.sentiment.polarity,    4)
    tb_subjectivity= round(blob.sentiment.subjectivity,4)
    tb_sentiment   = _classify(tb_polarity)

    textblob = TextBlobResult(
        polarity    = tb_polarity,
        subjectivity= tb_subjectivity,
        sentiment   = tb_sentiment,
    )

    # Word scores
    word_scores = _score_words(text)

    # Explanation
    explanation = _build_explanation(sentiment, word_scores, compound)

    return SentimentResponse(
        sentiment   = sentiment,
        compound    = compound,
        scores      = scores,
        word_scores = word_scores,
        textblob    = textblob,
        label       = label,
        emoji       = emoji,
        confidence  = _confidence(vader_raw),
        explanation = explanation,
    )
