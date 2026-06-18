import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6"
         style={{ background: '#080810' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="font-display text-8xl mb-6 text-white/10">404</div>
        <h1 className="font-display text-4xl font-light text-white mb-4">
          This page got lost in the cosmos.
        </h1>
        <p className="font-body text-white/40 mb-8">
          Even sentiment analysis can't find what isn't there.
        </p>
        <Link to="/" className="btn-primary">← Return to the Mirror</Link>
      </motion.div>
    </div>
  )
}
