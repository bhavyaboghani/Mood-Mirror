export function scoreToLabel(compound) {
  if (compound >= 0.6)  return { label: 'Radiant',  emoji: '✨', color: 'positive' }
  if (compound >= 0.3)  return { label: 'Warm',     emoji: '😊', color: 'positive' }
  if (compound >= 0.05) return { label: 'Pleasant', emoji: '🙂', color: 'positive' }
  if (compound > -0.05) return { label: 'Balanced', emoji: '😐', color: 'neutral'  }
  if (compound > -0.3)  return { label: 'Cool',     emoji: '😕', color: 'negative' }
  if (compound > -0.6)  return { label: 'Heavy',    emoji: '😞', color: 'negative' }
  return                       { label: 'Stormy',   emoji: '⛈️', color: 'negative' }
}

export function scoreToConstellationColor(compound) {
  if (compound >= 0.05)  return '#FFB830'
  if (compound <= -0.05) return '#E63946'
  return '#A8B2D0'
}

export function scoreToProgress(compound) {
  const normalized = (compound + 1) / 2
  return Math.max(0, Math.min(1, normalized))
}

export function confidencePercent(scores) {
  if (!scores) return 0
  const max = Math.max(scores.pos || 0, scores.neg || 0, scores.neu || 0)
  return Math.round(max * 100)
}

export function wordSentimentClass(score) {
  if (score > 0.1)  return 'word-positive'
  if (score < -0.1) return 'word-negative'
  return ''
}

export function getSentimentExplanation(result) {
  if (!result) return ''
  const { sentiment, word_scores } = result
  const positiveWords = (word_scores || []).filter(w => w.score > 0.1).map(w => w.word)
  const negativeWords = (word_scores || []).filter(w => w.score < -0.1).map(w => w.word)

  if (sentiment === 'positive') {
    if (positiveWords.length === 0) return 'The overall tone of this text feels positive.'
    return `Words like "${positiveWords.slice(0, 3).join('", "')}" give this text a positive feeling.`
  }
  if (sentiment === 'negative') {
    if (negativeWords.length === 0) return 'The overall tone of this text feels negative.'
    return `Words like "${negativeWords.slice(0, 3).join('", "')}" give this text a negative feeling.`
  }
  return 'This text carries a balanced, neutral tone — no strong emotional charge either way.'
}
