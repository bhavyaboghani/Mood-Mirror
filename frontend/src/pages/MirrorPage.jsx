import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ConstellationCanvas from '../components/canvas/ConstellationCanvas.jsx'
import Header from '../components/layout/Header.jsx'
import WordHighlighter from '../components/ui/WordHighlighter.jsx'
import SentimentMeter from '../components/ui/SentimentMeter.jsx'
import ScoreCard from '../components/ui/ScoreCard.jsx'
import { useSentiment } from '../hooks/useSentiment.js'
import useAppStore from '../store/useAppStore.js'
import { PLACEHOLDER_PROMPTS } from '../utils/constants.js'
import { scoreToLabel } from '../utils/sentimentHelpers.js'

export default function MirrorPage() {
  const engineRef   = useRef(null)
  const [text, setText] = useState('')
  const [placeholder, setPlaceholder] = useState(PLACEHOLDER_PROMPTS[0])
  const [placeholderIdx, setPlaceholderIdx] = useState(0)
  const { analyze, result, loading, error } = useSentiment()
  const setBackgroundProgress = useAppStore(s => s.setBackgroundProgress)
  const bgProgress = useAppStore(s => s.backgroundProgress)
  const isDark     = bgProgress < 0.45

  // Cycle placeholders
  useEffect(() => {
    const timer = setInterval(() => {
      if (!text) {
        setPlaceholderIdx(i => {
          const next = (i + 1) % PLACEHOLDER_PROMPTS.length
          setPlaceholder(PLACEHOLDER_PROMPTS[next])
          return next
        })
      }
    }, 3000)
    return () => clearInterval(timer)
  }, [text])

  // Mirror page starts at mid progress
  useEffect(() => {
    setBackgroundProgress(0.3)
  }, [setBackgroundProgress])

  const handleChange = useCallback((e) => {
    const val = e.target.value
    setText(val)
    analyze(val)
  }, [analyze])

  // Update constellation when result changes
  useEffect(() => {
    if (result && engineRef.current) {
      engineRef.current.clear()
      engineRef.current.addWords(result.word_scores || [])
    }
  }, [result])

  // Drive background from sentiment
  useEffect(() => {
    if (result) {
      const progress = 0.15 + ((result.compound + 1) / 2) * 0.6
      setBackgroundProgress(Math.max(0.1, Math.min(0.75, progress)))
    }
  }, [result, setBackgroundProgress])

  const sentiment  = result ? scoreToLabel(result.compound) : null
  const sentColors = {
    positive: { main: '#FFB830', glow: 'rgba(255,184,48,0.25)' },
    negative: { main: '#E63946', glow: 'rgba(230,57,70,0.25)'  },
    neutral:  { main: '#A8B2D0', glow: 'rgba(168,178,208,0.2)' },
  }
  const activeColor = sentiment ? sentColors[sentiment.color] : { main: 'rgba(108,99,255,0.5)', glow: 'transparent' }
  const bgColor     = isDark ? '#080810' : '#FAFAF7'
  const textColor   = isDark ? 'text-white'    : 'text-slate-800'
  const mutedColor  = isDark ? 'text-white/50' : 'text-slate-400'
  const cardBg      = isDark ? 'bg-white/5 border-white/10' : 'bg-white/80 border-black/8 shadow-sm'

  return (
    <div
      className="relative min-h-screen transition-colors duration-700"
      style={{ background: bgColor }}
    >
      <ConstellationCanvas engineRef={engineRef} />
      <Header />

      <div className="relative z-10 pt-24 pb-20 px-6 max-w-6xl mx-auto">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className={`font-display text-5xl md:text-6xl font-light mb-3 ${textColor}`}>
            The Mood Mirror
          </h1>
          <p className={`font-body text-lg ${mutedColor}`}>
            Type anything. Watch the universe feel it.
          </p>
        </motion.div>

        {/* Main layout */}
        <div className="grid md:grid-cols-5 gap-6">

          {/* Input — 3 cols */}
          <div className="md:col-span-3 space-y-4">

            {/* Textarea */}
            <motion.div
              animate={{
                boxShadow: text ? `0 0 50px ${activeColor.glow}` : 'none',
              }}
              transition={{ duration: 0.6 }}
              className={`rounded-2xl border overflow-hidden ${
                isDark ? 'border-white/10' : 'border-black/8'
              }`}
              style={{
                borderColor: text ? activeColor.main + '40' : undefined,
                background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
              }}
            >
              <textarea
                value={text}
                onChange={handleChange}
                placeholder={placeholder}
                rows={7}
                className={`w-full px-6 py-5 font-body text-lg leading-relaxed
                             bg-transparent focus:outline-none resize-none
                             placeholder-opacity-40 ${
                               isDark
                                 ? 'text-white placeholder-white/25'
                                 : 'text-slate-700 placeholder-slate-300'
                             }`}
              />

              {/* Bottom bar */}
              <div className={`flex items-center justify-between px-6 py-3 border-t ${
                isDark ? 'border-white/5' : 'border-black/5'
              }`}>
                <AnimatePresence mode="wait">
                  {loading ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className={`flex items-center gap-2 text-sm ${mutedColor}`}
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        className="w-3 h-3 border border-current border-t-transparent rounded-full"
                      />
                      Analyzing...
                    </motion.div>
                  ) : sentiment && text ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm"
                      style={{ color: activeColor.main }}
                    >
                      <span>{sentiment.emoji}</span>
                      <span className="font-medium">{sentiment.label}</span>
                      <span className={`font-mono text-xs ${mutedColor}`}>
                        ({result.compound >= 0 ? '+' : ''}{result.compound?.toFixed(3)})
                      </span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} exit={{ opacity: 0 }}
                      className={`text-sm ${mutedColor}`}
                    >
                      Dual-engine analysis · VADER + TextBlob
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className={`text-xs font-mono ${mutedColor}`}>
                  {text.length}/1000
                </div>
              </div>
            </motion.div>

            {/* Word highlights */}
            <AnimatePresence>
              {result && text && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`rounded-2xl p-6 border ${cardBg}`}
                >
                  <p className={`text-xs tracking-widest uppercase mb-4 font-medium ${mutedColor}`}>
                    Word Analysis
                  </p>
                  <WordHighlighter
                    text={text}
                    wordScores={result.word_scores || []}
                    isDark={isDark}
                  />
                  <p className={`text-xs mt-4 ${mutedColor}`}>
                    Hover highlighted words to see their emotional score
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="rounded-xl p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                >
                  ⚠️ {error} — Try again or check your connection.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Results panel — 2 cols */}
          <div className="md:col-span-2 space-y-4">

            {/* Sentiment meter */}
            <AnimatePresence>
              {result ? (
                <motion.div
                  key="meter"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`rounded-2xl p-6 border flex flex-col items-center ${cardBg}`}
                >
                  <SentimentMeter compound={result.compound} size={220} />
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  className={`rounded-2xl p-8 border flex flex-col items-center
                               justify-center min-h-64 ${cardBg}`}
                >
                  <div className={`text-4xl mb-3 opacity-30`}>🪞</div>
                  <p className={`text-sm text-center ${mutedColor}`}>
                    Start typing to see<br />your sentiment reflected here
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Score card */}
            <AnimatePresence>
              {result && (
                <ScoreCard result={result} isDark={isDark} />
              )}
            </AnimatePresence>

            {/* Real-world context */}
            <AnimatePresence>
              {result && sentiment && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-2xl p-5 border ${cardBg}`}
                >
                  <p className={`text-xs tracking-widest uppercase mb-3 font-medium ${mutedColor}`}>
                    Real World Context
                  </p>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-white/65' : 'text-slate-600'}`}>
                    Text like this would be classified as{' '}
                    <strong style={{ color: activeColor.main }}>{sentiment.label.toLowerCase()}</strong>{' '}
                    by sentiment systems at{' '}
                    {sentiment.color === 'positive'
                      ? 'Netflix, Amazon, and Airbnb — to surface the things people genuinely love.'
                      : sentiment.color === 'negative'
                      ? 'airlines and banks — to identify frustrated customers and prioritize their support.'
                      : 'news aggregators and research tools — as factual, emotionally neutral content.'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Clear button */}
        <AnimatePresence>
          {text && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 flex justify-center"
            >
              <button
                onClick={() => { setText(''); engineRef.current?.clear() }}
                className={`btn-ghost text-sm ${isDark ? 'text-white/50' : 'text-slate-400'}`}
              >
                ✕ Clear and start over
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
