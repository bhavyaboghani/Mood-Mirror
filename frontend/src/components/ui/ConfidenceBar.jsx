import { motion } from 'framer-motion'

export default function ConfidenceBar({ scores = {}, isDark = true }) {
  const items = [
    { key: 'pos', label: 'Positive', color: '#FFB830', value: scores.pos || 0 },
    { key: 'neu', label: 'Neutral',  color: '#A8B2D0', value: scores.neu || 0 },
    { key: 'neg', label: 'Negative', color: '#E63946', value: scores.neg || 0 },
  ]

  return (
    <div className="space-y-3">
      {items.map(({ key, label, color, value }) => (
        <div key={key}>
          <div className="flex justify-between mb-1">
            <span className={`text-xs font-body ${isDark ? 'text-white/50' : 'text-slate-500'}`}>
              {label}
            </span>
            <span className="text-xs font-mono" style={{ color }}>
              {Math.round(value * 100)}%
            </span>
          </div>
          <div className={`h-1.5 rounded-full ${isDark ? 'bg-white/8' : 'bg-black/8'}`}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: color }}
              initial={{ width: 0 }}
              animate={{ width: `${value * 100}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
