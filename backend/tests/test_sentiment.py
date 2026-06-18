import pytest
from app.services.sentiment_service import analyze_text

def test_positive_sentiment():
    result = analyze_text("I absolutely love this! It is wonderful and amazing.")
    assert result.sentiment == "positive"
    assert result.compound > 0.5
    assert result.label in ["Radiant", "Warm", "Pleasant"]

def test_negative_sentiment():
    result = analyze_text("This is terrible. Worst experience ever.")
    assert result.sentiment == "negative"
    assert result.compound < -0.5

def test_neutral_sentiment():
    result = analyze_text("The meeting is scheduled for 3pm on Thursday.")
    assert result.sentiment == "neutral"
    assert abs(result.compound) < 0.05

def test_word_scores_returned():
    result = analyze_text("I love this amazing product!")
    assert len(result.word_scores) > 0
    words = [w.word for w in result.word_scores]
    assert any(w in words for w in ["love", "amazing"])

def test_textblob_included():
    result = analyze_text("Great experience overall!")
    assert result.textblob is not None
    assert result.textblob.polarity > 0

def test_explanation_generated():
    result = analyze_text("This was an absolutely wonderful day!")
    assert len(result.explanation) > 10
