import { motion } from 'framer-motion'

export default function WordHighlighter({ text = '', wordScores = [], isDark = true }) {
  if (!text || !wordScores.length) {
    return (
      <p className={`font-body text-lg leading-relaxed ${isDark ? 'text-white/70' : 'text-slate-600'}`}>
        {text}
      </p>
    )
  }

  const scoreMap = {}
  wordScores.forEach(w => { scoreMap[w.word.toLowerCase()] = w })

  // Tokenize preserving spaces and punctuation
  const tokens = text.split(/(\s+|[.,!?;:'"()])/)

  return (
    <p className={`font-body text-lg leading-relaxed ${isDark ? 'text-white/80' : 'text-slate-700'}`}>
      {tokens.map((token, i) => {
        const clean = token.toLowerCase().replace(/[^a-z]/g, '')
        const ws    = scoreMap[clean]
        if (!ws || Math.abs(ws.score) <= 0.05) return <span key={i}>{token}</span>

        const isPos    = ws.score > 0
        const bgColor  = isPos ? 'rgba(255,184,48,0.2)'  : 'rgba(230,57,70,0.2)'
        const txtColor = isPos ? '#FF8C00'                : '#E63946'
        const border   = isPos ? '#FFB830'                : '#E63946'

        return (
          <motion.span
            key={i}
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            title={`Score: ${ws.score > 0 ? '+' : ''}${ws.score.toFixed(2)} (${ws.sentiment})`}
            style={{
              background:   bgColor,
              color:        txtColor,
              borderBottom: `2px solid ${border}`,
              borderRadius: '3px',
              padding:      '0 2px',
              cursor:       'help',
            }}
          >
            {token}
          </motion.span>
        )
      })}
    </p>
  )
}
