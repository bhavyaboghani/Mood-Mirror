import { motion } from 'framer-motion'
import { scoreToLabel, getSentimentExplanation } from '../../utils/sentimentHelpers.js'
import ConfidenceBar from './ConfidenceBar.jsx'

export default function ScoreCard({ result, isDark = true }) {
  if (!result) return null
  const { label, emoji, color: sentType } = scoreToLabel(result.compound)
  const colors = {
    positive: '#FFB830',
    negative: '#E63946',
    neutral:  '#A8B2D0',
  }
  const accent = colors[sentType]
  const explanation = getSentimentExplanation(result)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`rounded-2xl p-6 border ${
        isDark
          ? 'bg-white/5 border-white/10'
          : 'bg-white/70 border-black/8 shadow-sm'
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-5">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
          style={{ background: accent + '20', border: `1px solid ${accent}40` }}
        >
          {emoji}
        </div>
        <div>
          <div className="font-display text-2xl font-light" style={{ color: accent }}>
            {label}
          </div>
          <div className={`text-sm mt-0.5 ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
            Sentiment Score: <span className="font-mono">{result.compound >= 0 ? '+' : ''}{result.compound?.toFixed(3)}</span>
          </div>
        </div>
      </div>

      {/* Explanation */}
      <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-white/65' : 'text-slate-600'}`}>
        {explanation}
      </p>

      {/* Confidence bars */}
      <ConfidenceBar scores={result.scores} isDark={isDark} />

      {/* Method badge */}
      <div className={`mt-4 pt-4 border-t ${isDark ? 'border-white/8' : 'border-black/6'}`}>
        <div className="flex gap-2 flex-wrap">
          <span className={`text-xs px-2 py-1 rounded-full font-mono ${
            isDark ? 'bg-white/8 text-white/40' : 'bg-black/5 text-slate-400'
          }`}>VADER</span>
          <span className={`text-xs px-2 py-1 rounded-full font-mono ${
            isDark ? 'bg-white/8 text-white/40' : 'bg-black/5 text-slate-400'
          }`}>TextBlob</span>
          <span className={`text-xs ml-auto ${isDark ? 'text-white/25' : 'text-slate-300'}`}>
            Dual-engine analysis
          </span>
        </div>
      </div>
    </motion.div>
  )
}
