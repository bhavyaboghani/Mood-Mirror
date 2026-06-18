import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EXERCISE_2_SENTENCES } from '../../data/storyContent.js'

const OPTIONS = [
  { value: 'positive', emoji: '😊', label: 'Positive', color: '#FFB830' },
  { value: 'neutral',  emoji: '😐', label: 'Neutral',  color: '#A8B2D0' },
  { value: 'negative', emoji: '😞', label: 'Negative', color: '#E63946' },
]

export default function SortExercise({ isDark = false, onComplete }) {
  const [current,  setCurrent]  = useState(0)
  const [answers,  setAnswers]  = useState({})
  const [revealed, setRevealed] = useState(false)
  const [done,     setDone]     = useState(false)

  const sentence = EXERCISE_2_SENTENCES[current]

  function handleAnswer(value) {
    if (revealed) return
    const isCorrect = value === sentence.sentiment
    setAnswers(a => ({ ...a, [sentence.id]: { value, isCorrect } }))
    setRevealed(true)
  }

  function handleNext() {
    setRevealed(false)
    if (current < EXERCISE_2_SENTENCES.length - 1) {
      setCurrent(c => c + 1)
    } else {
      setDone(true)
      const score = Math.round(
        (Object.values(answers).filter(a => a.isCorrect).length / EXERCISE_2_SENTENCES.length) * 100
      )
      onComplete?.(score)
    }
  }

  const textColor  = isDark ? 'text-white' : 'text-slate-800'
  const mutedColor = isDark ? 'text-white/50' : 'text-slate-400'
  const cardBg     = isDark ? 'bg-white/5 border-white/10' : 'bg-white border-black/8 shadow-sm'

  if (done) {
    const correct = Object.values(answers).filter(a => a.isCorrect).length
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-2xl p-8 border text-center ${cardBg}`}
      >
        <div className="text-5xl mb-4">
          {correct === EXERCISE_2_SENTENCES.length ? '🌟' : correct >= 4 ? '✨' : '💫'}
        </div>
        <h3 className={`font-display text-3xl font-light mb-2 ${textColor}`}>
          {correct}/{EXERCISE_2_SENTENCES.length} correct
        </h3>
        <p className={`${mutedColor} text-sm`}>
          {correct === EXERCISE_2_SENTENCES.length
            ? "Perfect! You're reading sentiment like a pro."
            : correct >= 4
            ? "Great job! Sentiment analysis is tricky — especially mixed sentences."
            : "Good start! The more you practice, the more natural it feels."}
        </p>
      </motion.div>
    )
  }

  const userAnswer = answers[sentence?.id]

  return (
    <div className="space-y-4">
      {/* Progress */}
      <div className="flex gap-1.5 mb-6">
        {EXERCISE_2_SENTENCES.map((_, i) => (
          <div
            key={i}
            className="h-1 flex-1 rounded-full transition-all duration-500"
            style={{
              background: i < current
                ? '#FFB830'
                : i === current
                ? 'rgba(255,184,48,0.4)'
                : isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
            }}
          />
        ))}
      </div>

      {/* Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={sentence.id}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className={`rounded-2xl p-6 border ${cardBg}`}
        >
          <p className={`font-body text-lg leading-relaxed ${textColor}`}>
            "{sentence.text}"
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Options */}
      {!revealed && (
        <div className="grid grid-cols-3 gap-3">
          {OPTIONS.map(opt => (
            <motion.button
              key={opt.value}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleAnswer(opt.value)}
              className={`py-4 rounded-xl border flex flex-col items-center gap-2
                          transition-all duration-200 ${
                            isDark
                              ? 'border-white/10 bg-white/5 hover:bg-white/10'
                              : 'border-black/8 bg-white/80 hover:bg-white shadow-sm'
                          }`}
            >
              <span className="text-2xl">{opt.emoji}</span>
              <span className={`text-sm font-medium ${textColor}`}>{opt.label}</span>
            </motion.button>
          ))}
        </div>
      )}

      {/* Feedback */}
      <AnimatePresence>
        {revealed && userAnswer && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-xl p-4 border ${
              userAnswer.isCorrect
                ? 'bg-amber-400/10 border-amber-400/30'
                : 'bg-red-400/10 border-red-400/30'
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="text-xl">{userAnswer.isCorrect ? '✅' : '💡'}</span>
              <div>
                <p className={`font-medium text-sm mb-1 ${textColor}`}>
                  {userAnswer.isCorrect ? 'Correct!' : `The answer is ${sentence.sentiment}.`}
                </p>
                <p className={`text-xs leading-relaxed ${mutedColor}`}>
                  {userAnswer.isCorrect
                    ? `Yes — this text is ${sentence.sentiment}. You spotted it perfectly.`
                    : `Look for the emotional charge in the words. Phrases like "${sentence.text.split(' ').slice(0,4).join(' ')}..." set the tone.`}
                </p>
              </div>
            </div>
            <button
              onClick={handleNext}
              className="mt-3 w-full py-2 rounded-lg text-sm font-medium
                         bg-white/10 hover:bg-white/20 transition-colors"
              style={{ color: sentence.color }}
            >
              {current < EXERCISE_2_SENTENCES.length - 1 ? 'Next →' : 'See Results →'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
