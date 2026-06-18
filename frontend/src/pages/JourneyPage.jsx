import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import ConstellationCanvas from '../components/canvas/ConstellationCanvas.jsx'
import SortExercise from '../components/exercises/SortExercise.jsx'
import WordHighlighter from '../components/ui/WordHighlighter.jsx'
import Header from '../components/layout/Header.jsx'
import useAppStore from '../store/useAppStore.js'
import { useScrollProgress } from '../hooks/useScrollProgress.js'
import {
  CHAPTER_1_SECTIONS,
  CHAPTER_2_EXAMPLES,
  CHAPTER_3_WORDS,
  CHAPTER_3_EXERCISE,
  EPILOGUE_FACTS,
} from '../data/storyContent.js'

// Reusable fade-in section
function FadeSection({ children, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Eyebrow label
function Eyebrow({ children, color = 'rgba(255,255,255,0.35)' }) {
  return (
    <p className="font-body text-xs tracking-[0.2em] uppercase mb-4 font-medium"
       style={{ color }}>
      {children}
    </p>
  )
}

// Chapter 1 — What is Sentiment?
function Chapter1({ isDark }) {
  const textColor  = isDark ? 'text-white'     : 'text-slate-800'
  const mutedColor = isDark ? 'text-white/55'  : 'text-slate-500'
  const borderCol  = isDark ? 'border-white/8' : 'border-black/6'

  return (
    <div className="chapter-section">
      <Eyebrow>Chapter One</Eyebrow>

      <FadeSection>
        <h2 className={`display-text text-5xl md:text-6xl mb-8 ${textColor}`}>
          That constellation<br />
          you just created?<br />
          <span className={isDark ? 'text-white/45 italic' : 'text-slate-400 italic'}>
            It wasn't random.
          </span>
        </h2>
      </FadeSection>

      <FadeSection className="mt-12 space-y-10">
        {CHAPTER_1_SECTIONS.map((section, i) => (
          <div key={section.id} className={`pb-10 ${i < CHAPTER_1_SECTIONS.length - 1 ? `border-b ${borderCol}` : ''}`}>
            {section.eyebrow && i > 0 && (
              <Eyebrow color={isDark ? 'rgba(255,255,255,0.3)' : '#94a3b8'}>{section.eyebrow}</Eyebrow>
            )}
            {section.heading && i > 0 && (
              <h3 className={`font-display text-3xl font-light mb-4 ${textColor}`}>
                {section.heading}
              </h3>
            )}
            {section.body.split('\n').filter(Boolean).map((para, j) => (
              <p key={j} className={`font-body text-lg leading-relaxed mb-4 ${mutedColor}`}>
                {para}
              </p>
            ))}
            {section.stat && (
              <div className={`mt-6 inline-block px-6 py-3 rounded-full border ${
                isDark ? 'border-white/10 bg-white/5' : 'border-black/8 bg-black/3'
              }`}>
                <span className="font-mono text-2xl font-medium"
                      style={{ color: '#FFB830' }}>{section.stat}</span>
                <span className={`ml-3 text-sm ${mutedColor}`}>posted every single day</span>
              </div>
            )}
          </div>
        ))}
      </FadeSection>
    </div>
  )
}

// Chapter 2 — The Three Frequencies
function Chapter2({ isDark }) {
  const [active, setActive] = useState(null)
  const textColor  = isDark ? 'text-white'    : 'text-slate-800'
  const mutedColor = isDark ? 'text-white/55' : 'text-slate-500'

  return (
    <div className="chapter-section">
      <Eyebrow>Chapter Two</Eyebrow>
      <FadeSection>
        <h2 className={`display-text text-5xl md:text-6xl mb-4 ${textColor}`}>
          The three<br />frequencies<br />
          <span className={isDark ? 'text-white/40 italic' : 'text-slate-400 italic'}>
            of human feeling.
          </span>
        </h2>
        <p className={`font-body text-lg mt-6 mb-12 max-w-lg ${mutedColor}`}>
          Hover each example. Watch the constellation react. Feel the difference.
        </p>
      </FadeSection>

      <div className="space-y-6">
        {CHAPTER_2_EXAMPLES.map((ex, i) => (
          <FadeSection key={ex.id}>
            <motion.div
              onHoverStart={() => setActive(ex.id)}
              onHoverEnd={() => setActive(null)}
              animate={{
                borderColor: active === ex.id ? ex.color + '60' : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                boxShadow: active === ex.id ? `0 0 32px ${ex.color}20` : 'none',
              }}
              transition={{ duration: 0.4 }}
              className={`rounded-2xl p-6 border cursor-default ${
                isDark ? 'bg-white/4' : 'bg-white/70 shadow-sm'
              }`}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full" style={{ background: ex.color,
                  boxShadow: `0 0 10px ${ex.color}80` }} />
                <span className="text-sm font-medium font-body"
                      style={{ color: ex.color }}>{ex.label}</span>
              </div>

              {/* Text with keyword highlights */}
              <p className={`font-body text-lg leading-relaxed mb-4 ${textColor}`}>
                {ex.text.split(' ').map((word, wi) => {
                  const clean   = word.replace(/[.,!?]/g, '')
                  const isKey   = ex.keywords.includes(clean)
                  return (
                    <span key={wi}>
                      {isKey && active === ex.id ? (
                        <motion.span
                          initial={{ opacity: 0.7 }}
                          animate={{ opacity: 1 }}
                          style={{
                            color:            ex.color,
                            borderBottom:     `2px solid ${ex.color}`,
                            paddingBottom:    '1px',
                          }}
                        >{word}</motion.span>
                      ) : word}{' '}
                    </span>
                  )
                })}
              </p>

              {/* Insight */}
              <AnimatePresence>
                {active === ex.id && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`text-sm leading-relaxed overflow-hidden ${mutedColor}`}
                  >
                    💡 {ex.insight}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          </FadeSection>
        ))}
      </div>

      {/* Exercise embed */}
      <FadeSection className="mt-16">
        <div className={`rounded-2xl p-6 border ${
          isDark ? 'border-white/10 bg-white/3' : 'border-black/6 bg-white/50'
        }`}>
          <Eyebrow>Quick Check</Eyebrow>
          <h3 className={`font-display text-2xl font-light mb-2 ${textColor}`}>
            Now sort these sentences.
          </h3>
          <p className={`text-sm mb-6 ${mutedColor}`}>
            Read each one and decide: Positive, Neutral, or Negative?
          </p>
          <SortExercise isDark={isDark} />
        </div>
      </FadeSection>
    </div>
  )
}

// Chapter 3 — Word by Word
function Chapter3({ isDark }) {
  const [selected, setSelected] = useState(null)
  const [userTapped, setUserTapped] = useState(new Set())
  const [revealed, setReveal] = useState(false)
  const textColor  = isDark ? 'text-white'    : 'text-slate-800'
  const mutedColor = isDark ? 'text-white/55' : 'text-slate-500'
  const cardBg     = isDark ? 'bg-white/4 border-white/8' : 'bg-white/70 border-black/6 shadow-sm'

  function getBarColor(score) {
    if (score > 0.5)  return '#FFB830'
    if (score > 0)    return '#FFC857'
    if (score > -0.5) return '#E63946'
    return '#8B0000'
  }

  function toggleWord(word) {
    setUserTapped(prev => {
      const next = new Set(prev)
      next.has(word) ? next.delete(word) : next.add(word)
      return next
    })
  }

  const exerciseWords = CHAPTER_3_EXERCISE.text.split(/(\s+)/)
  const wordScoreMap  = {}
  CHAPTER_3_EXERCISE.words.forEach(w => { wordScoreMap[w.word.toLowerCase()] = w })

  return (
    <div className="chapter-section">
      <Eyebrow>Chapter Three</Eyebrow>
      <FadeSection>
        <h2 className={`display-text text-5xl md:text-6xl mb-6 ${textColor}`}>
          Every word<br />has a score.
        </h2>
        <p className={`font-body text-lg max-w-lg ${mutedColor}`}>
          Computers don't read sentences the way we do. They score every single word individually — then add it all up.
        </p>
      </FadeSection>

      {/* Word score cards */}
      <FadeSection className="mt-12">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {CHAPTER_3_WORDS.map(item => (
            <motion.div
              key={item.word}
              whileHover={{ scale: 1.03, y: -2 }}
              onClick={() => setSelected(selected === item.word ? null : item.word)}
              className={`rounded-xl p-4 border cursor-pointer transition-all ${cardBg} ${
                selected === item.word ? 'ring-1 ring-offset-0' : ''
              }`}
              style={{
                ringColor: getBarColor(item.score),
                borderColor: selected === item.word
                  ? getBarColor(item.score) + '60'
                  : undefined,
              }}
            >
              <div className={`font-display text-xl mb-2 ${textColor}`}>{item.word}</div>
              <div className="flex items-center gap-2">
                <div className={`h-1.5 rounded-full flex-1 ${isDark ? 'bg-white/8' : 'bg-black/8'}`}>
                  <motion.div
                    className="h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.abs(item.score) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    style={{
                      background: getBarColor(item.score),
                      marginLeft: item.score < 0 ? 'auto' : 0,
                    }}
                  />
                </div>
                <span className="font-mono text-xs" style={{ color: getBarColor(item.score) }}>
                  {item.score > 0 ? '+' : ''}{item.score.toFixed(2)}
                </span>
              </div>
              <div className={`text-xs mt-2 ${mutedColor}`}>{item.category}</div>
            </motion.div>
          ))}
        </div>
      </FadeSection>

      {/* Word Hunt Exercise */}
      <FadeSection className="mt-16">
        <div className={`rounded-2xl p-6 border ${cardBg}`}>
          <Eyebrow>Exercise — Word Hunt</Eyebrow>
          <h3 className={`font-display text-2xl font-light mb-2 ${textColor}`}>
            Tap every word that carries emotion.
          </h3>
          <p className={`text-sm mb-6 ${mutedColor}`}>
            Positive or negative — tap any word you think has emotional weight.
          </p>

          <div className="font-body text-lg leading-relaxed flex flex-wrap gap-1 mb-6">
            {exerciseWords.map((token, i) => {
              const clean = token.toLowerCase().replace(/[^a-z]/g, '')
              const ws    = wordScoreMap[clean]
              const tapped = userTapped.has(token.toLowerCase().trim())
              const isEmo  = ws && Math.abs(ws.score) > 0.1

              if (!clean) return <span key={i}>{token}</span>

              return (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => !revealed && toggleWord(token.toLowerCase().trim())}
                  className={`cursor-pointer px-1 py-0.5 rounded transition-all duration-200 ${textColor}`}
                  style={{
                    background: revealed
                      ? isEmo
                        ? (ws.sentiment === 'positive' ? 'rgba(255,184,48,0.25)' : 'rgba(230,57,70,0.25)')
                        : 'transparent'
                      : tapped
                      ? 'rgba(108,99,255,0.3)'
                      : 'transparent',
                    borderBottom: revealed && isEmo
                      ? `2px solid ${ws.sentiment === 'positive' ? '#FFB830' : '#E63946'}`
                      : tapped && !revealed
                      ? '2px solid rgba(108,99,255,0.6)'
                      : '2px solid transparent',
                  }}
                >
                  {token}
                </motion.span>
              )
            })}
          </div>

          {!revealed ? (
            <button
              onClick={() => setReveal(true)}
              className="btn-primary text-sm py-3 px-6"
            >
              Reveal Analysis
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 p-4 rounded-xl bg-amber-400/10 border border-amber-400/20"
            >
              <p className={`text-sm leading-relaxed ${mutedColor}`}>
                ✨ <strong className="font-medium">Highlighted in gold:</strong> positive words (fantastic, beautiful, wonderful, enthusiastic).{' '}
                <strong className="font-medium" style={{ color: '#E63946' }}>In red:</strong> negative words (terrible, overpriced, frustrating).{' '}
                The rest are neutral — just facts and connectors.
              </p>
            </motion.div>
          )}
        </div>
      </FadeSection>
    </div>
  )
}

// Epilogue
function Epilogue({ isDark, onComplete }) {
  const textColor  = isDark ? 'text-white'    : 'text-slate-800'
  const mutedColor = isDark ? 'text-white/55' : 'text-slate-500'
  const cardBg     = isDark ? 'bg-white/4 border-white/8' : 'bg-white/70 border-black/6 shadow-sm'
  const navigate   = useNavigate()

  return (
    <div className="chapter-section">
      <Eyebrow>Why It Matters</Eyebrow>
      <FadeSection>
        <h2 className={`display-text text-5xl md:text-6xl mb-6 ${textColor}`}>
          Words are never<br />just words.
        </h2>
        <p className={`font-body text-xl leading-relaxed max-w-lg ${mutedColor}`}>
          The same technology you just used is quietly running everywhere — right now.
        </p>
      </FadeSection>

      <div className="grid md:grid-cols-2 gap-4 mt-12">
        {EPILOGUE_FACTS.map((fact, i) => (
          <FadeSection key={i}>
            <div className={`rounded-2xl p-6 border h-full ${cardBg}`}>
              <div className="text-3xl mb-3">{fact.icon}</div>
              <div className="font-display text-xl mb-2" style={{ color: '#FFB830' }}>
                {fact.stat}
              </div>
              <p className={`text-sm leading-relaxed ${mutedColor}`}>{fact.detail}</p>
            </div>
          </FadeSection>
        ))}
      </div>

      <FadeSection className="mt-16 text-center">
        <blockquote className={`font-display text-2xl md:text-3xl font-light italic leading-relaxed
                                max-w-2xl mx-auto mb-10 ${textColor}`}>
          "Every time someone types a message anywhere on Earth — a review, a tweet, a text —
          they're sending a feeling into the universe. Now you know how to read it."
        </blockquote>

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/mirror')}
          className="btn-primary text-lg px-10 py-5"
          style={{
            background: 'linear-gradient(135deg, #FFB830, #FF8C00)',
            boxShadow: '0 0 40px rgba(255,184,48,0.35)',
          }}
        >
          ✨ Open the Mood Mirror
        </motion.button>
        <p className={`mt-4 text-sm ${mutedColor}`}>
          Analyze any text. Watch the universe feel it.
        </p>
      </FadeSection>
    </div>
  )
}

// MAIN JOURNEY PAGE
export default function JourneyPage() {
  const bgProgress = useAppStore(s => s.backgroundProgress)
  const isDark     = bgProgress < 0.45
  useScrollProgress(0.05, 0.85)

  const textBg = isDark ? '#080810' : '#FAFAF7'

  return (
    <div
      className="relative min-h-screen transition-colors duration-700"
      style={{ background: textBg }}
    >
      <ConstellationCanvas />
      <Header />

      <div className="relative z-10 pt-20">
        <Chapter1  isDark={isDark} />
        <Chapter2  isDark={isDark} />
        <Chapter3  isDark={isDark} />
        <Epilogue  isDark={isDark} />
      </div>
    </div>
  )
}
