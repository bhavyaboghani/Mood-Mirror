import { motion } from 'framer-motion'

const variants = {
  initial:  { opacity: 0, y: 16 },
  animate:  { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  exit:     { opacity: 0, y: -16, transition: { duration: 0.35, ease: 'easeIn' } },
}

export default function PageWrapper({ children, className = '' }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`relative min-h-screen ${className}`}
    >
      {children}
    </motion.div>
  )
}
