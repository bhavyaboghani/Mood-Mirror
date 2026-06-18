import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import useAppStore from '../../store/useAppStore.js'

export default function Header() {
  const location           = useLocation()
  const completedChapters  = useAppStore(s => s.completedChapters)
  const isLanding          = location.pathname === '/'
  const bgProgress         = useAppStore(s => s.backgroundProgress)
  const isDark             = bgProgress < 0.5

  if (isLanding) return null

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between
                  px-6 py-4 backdrop-blur-md border-b
                  ${isDark
                    ? 'border-white/10 bg-black/20'
                    : 'border-black/8 bg-white/60'}`}
    >
      <Link to="/" className={`font-display text-xl font-light tracking-wide
                               ${isDark ? 'text-white/90' : 'text-slate-800'}`}>
        The Mood Mirror
      </Link>

      <div className="flex items-center gap-3">
        {[1,2,3,4,5].map(i => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-500 ${
              completedChapters.includes(i)
                ? 'bg-amber-400 w-5'
                : isDark ? 'bg-white/20' : 'bg-black/15'
            }`}
          />
        ))}
      </div>

      <Link
        to="/mirror"
        className={`text-sm font-medium transition-colors duration-300
                    ${isDark
                      ? 'text-white/50 hover:text-white/90'
                      : 'text-slate-400 hover:text-slate-700'}`}
      >
        Open Mirror →
      </Link>
    </motion.header>
  )
}
