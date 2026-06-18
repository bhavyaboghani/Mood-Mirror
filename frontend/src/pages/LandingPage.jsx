import { useRef, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ConstellationCanvas from '../components/canvas/ConstellationCanvas.jsx'
import { useSentiment } from '../hooks/useSentiment.js'
import { scoreToLabel } from '../utils/sentimentHelpers.js'
import useAppStore from '../store/useAppStore.js'

export default function LandingPage() {
  const navigate            = useNavigate()
  const engineRef           = useRef(null)
  const { analyze, result, loading } = useSentiment()
  const setBackgroundProgress = useAppStore(s => s.setBackgroundProgress)
  const [text,     setText]   = useState('')
  const [phase,    setPhase]  = useState(0) // 0=intro lines, 1=input, 2=result
  const [clickCount, setClickCount] = useState(0)

  // Reset to dark on landing
  useEffect(() => {
    setBackgroundProgress(0)
    document.body.style.background = '#080810'
    return () => { document.body.style.background = '' }
  }, [setBackgroundProgress])

  // Animate intro phases
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 2800)
    const t2 = setTimeout(() => setPhase(2), 4200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  function handleType(e) {
    const val = e.target.value
    setText(val)
    analyze(val)
    if (engineRef.current && result) {
      engineRef.current.addWords(result.word_scores || [])
    }
  }

  // Easter egg: click title 5 times
  function handleTitleClick() {
    const next = clickCount + 1
    setClickCount(next)
    if (next >= 5 && engineRef.current) {
      engineRef.current.spawnAmbient(60)
      setClickCount(0)
    }
  }

  function handleContinue() {
    navigate('/journey')
  }

  const sentimentInfo = result ? scoreToLabel(result.compound) : null
  const colors = {
    positive: '#FFB830',
    negative: '#E63946',
    neutral:  '#A8B2D0',
  }
  const glowColor = sentimentInfo ? colors[sentimentInfo.color] : 'transparent'

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
         style={{ background: '#080810' }}>

      {/* Canvas */}
      <ConstellationCanvas engineRef={engineRef} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl mx-auto">

        {/* Intro lines */}
        <AnimatePresence>
          {phase >= 0 && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="font-display text-white/40 text-lg tracking-widest uppercase mb-6"
              onClick={handleTitleClick}
              style={{ cursor: 'default' }}
            >
              The Mood Mirror
            </motion.p>
          )}
        </AnimatePresence>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.4, ease: 'easeOut' }}
          className="font-display text-5xl md:text-7xl font-light text-white leading-tight mb-4"
        >
          Every word you've<br />
          ever typed carried<br />
          <span className="italic text-white/60">a feeling.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 1 ? 1 : 0 }}
          transition={{ duration: 1.2 }}
          className="font-body text-white/50 text-lg mb-12"
        >
          This is what that looks like.
        </motion.p>

        {/* Input */}
        <AnimatePresence>
          {phase >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full"
            >
              <div
                className="relative rounded-2xl transition-all duration-700"
                style={{
                  boxShadow: text
                    ? `0 0 40px ${glowColor}33, 0 0 80px ${glowColor}11`
                    : '0 0 0px transparent',
                  border: `1px solid ${text ? glowColor + '40' : 'rgba(255,255,255,0.08)'}`,
                }}
              >
                <textarea
                  value={text}
                  onChange={handleType}
                  placeholder="Type anything. A thought. A memory. A feeling. A single word..."
                  rows={3}
                  autoFocus
                  className="w-full bg-white/4 backdrop-blur-sm rounded-2xl px-6 py-5
                             font-body text-lg text-white placeholder-white/25
                             focus:outline-none resize-none leading-relaxed"
                  style={{ background: 'rgba(255,255,255,0.04)' }}
                />

                {/* Live sentiment label */}
                <AnimatePresence>
                  {sentimentInfo && text && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute top-3 right-4 flex items-center gap-1.5
                                 px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: glowColor + '20',
                        color: glowColor,
                        border: `1px solid ${glowColor}40`,
                      }}
                    >
                      <span>{sentimentInfo.emoji}</span>
                      <span>{sentimentInfo.label}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Loading */}
              <AnimatePresence>
                {loading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-center gap-2 mt-4 text-white/30 text-sm"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-3 h-3 border border-white/20 border-t-white/60 rounded-full"
                    />
                    Reading the feeling...
                  </motion.div>
                )}
              </AnimatePresence>

              {/* CTA */}
              <AnimatePresence>
                {text.length > 5 && !loading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex flex-col items-center gap-3"
                  >
                    <button
                      onClick={handleContinue}
                      className="btn-primary"
                    >
                      Ready to understand what just happened? →
                    </button>
                    <p className="text-white/25 text-xs">
                      An interactive journey through sentiment analysis
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll hint — before typing */}
        <AnimatePresence>
          {phase >= 2 && !text && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.35 }}
              exit={{ opacity: 0 }}
              className="mt-8 text-white text-sm font-body animate-pulse-soft"
            >
              ↑ Start typing above
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
           style={{ background: 'linear-gradient(to top, #080810, transparent)' }} />
    </div>
  )
}
