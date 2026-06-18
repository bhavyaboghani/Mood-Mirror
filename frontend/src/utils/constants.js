export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export const CHAPTERS = [
  { id: 0, title: 'The Beginning',         path: 'landing'   },
  { id: 1, title: 'What is Sentiment?',    path: 'chapter-1' },
  { id: 2, title: 'The Three Frequencies', path: 'chapter-2' },
  { id: 3, title: 'Word by Word',          path: 'chapter-3' },
  { id: 4, title: 'The Mood Mirror',       path: 'chapter-4' },
  { id: 5, title: 'Why It Matters',        path: 'epilogue'  },
]

export const SENTIMENT_LABELS = {
  positive: { label: 'Positive', color: '#FFB830', bg: 'rgba(255,184,48,0.1)'  },
  negative: { label: 'Negative', color: '#E63946', bg: 'rgba(230,57,70,0.1)'   },
  neutral:  { label: 'Neutral',  color: '#A8B2D0', bg: 'rgba(168,178,208,0.1)' },
}

export const PLACEHOLDER_PROMPTS = [
  'Write about your favorite place...',
  'Describe how today feels...',
  'Type a movie review...',
  'Write something that made you smile...',
  'Describe your dream day...',
  'Tell me about someone you love...',
  'Write about something that frustrated you...',
  'Describe your favorite food...',
]

export const DEBOUNCE_MS = 500
