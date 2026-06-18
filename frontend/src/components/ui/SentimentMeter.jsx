import { motion } from 'framer-motion'
import { scoreToLabel } from '../../utils/sentimentHelpers.js'

export default function SentimentMeter({ compound = 0, size = 200 }) {
  const { label, emoji, color: sentType } = scoreToLabel(compound)
  const colors = {
    positive: { arc: '#FFB830', text: '#FF8C00', bg: 'rgba(255,184,48,0.1)' },
    negative: { arc: '#E63946', text: '#C0212C', bg: 'rgba(230,57,70,0.1)'  },
    neutral:  { arc: '#A8B2D0', text: '#6B7599', bg: 'rgba(168,178,208,0.1)'},
  }
  const c = colors[sentType]

  // Arc math: 0 = -140deg, 1 = +140deg range (280deg total)
  const normalized = (compound + 1) / 2         // 0..1
  const angle      = -140 + normalized * 280     // -140..+140 deg
  const r          = size * 0.38
  const cx         = size / 2
  const cy         = size / 2

  // Arc path for background track
  const startAngle = -140 * (Math.PI / 180)
  const endAngle   =  140 * (Math.PI / 180)
  const toX = (a) => cx + r * Math.cos(a - Math.PI / 2)
  const toY = (a) => cy + r * Math.sin(a - Math.PI / 2)

  const bgPath = `M ${toX(startAngle)} ${toY(startAngle)}
                  A ${r} ${r} 0 1 1 ${toX(endAngle)} ${toY(endAngle)}`

  const fillAngle   = -140 * (Math.PI / 180)
  const fillEnd     = angle * (Math.PI / 180) - Math.PI / 2 + Math.PI / 2
  const actualFill  = (-140 + normalized * 280) * (Math.PI / 180)
  const fillPath    = `M ${toX(fillAngle)} ${toY(fillAngle)}
                       A ${r} ${r} 0 ${normalized > 0.5 ? 1 : 0} 1
                         ${toX(actualFill - Math.PI/2 + Math.PI/2)} ${toY(actualFill - Math.PI/2 + Math.PI/2)}`

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size * 0.65 }}>
        <svg width={size} height={size * 0.7} viewBox={`0 0 ${size} ${size * 0.7}`}>
          {/* Background track */}
          <path d={bgPath} fill="none" stroke="rgba(255,255,255,0.08)"
                strokeWidth="6" strokeLinecap="round" />

          {/* Colored fill */}
          <motion.path
            d={fillPath}
            fill="none"
            stroke={c.arc}
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />

          {/* Needle */}
          <motion.line
            x1={cx} y1={cy}
            animate={{
              x2: cx + (r * 0.85) * Math.cos((angle - 90) * Math.PI / 180),
              y2: cy + (r * 0.85) * Math.sin((angle - 90) * Math.PI / 180),
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            stroke={c.arc}
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Center dot */}
          <circle cx={cx} cy={cy} r="5" fill={c.arc} />

          {/* Labels */}
          <text x={cx - r - 4} y={cy + 20}
                fill="rgba(255,255,255,0.35)" fontSize="9" textAnchor="middle">😞</text>
          <text x={cx + r + 4} y={cy + 20}
                fill="rgba(255,255,255,0.35)" fontSize="9" textAnchor="middle">😊</text>
        </svg>
      </div>

      <motion.div
        key={label}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="text-4xl mb-1">{emoji}</div>
        <div className="font-display text-2xl font-light" style={{ color: c.arc }}>{label}</div>
        <div className="text-sm text-white/40 mt-1 font-mono">
          {compound >= 0 ? '+' : ''}{compound.toFixed(3)}
        </div>
      </motion.div>
    </div>
  )
}
