import { useEffect } from 'react'
import useAppStore from '../store/useAppStore.js'

export function useScrollProgress(minProgress = 0, maxProgress = 1) {
  const setBackgroundProgress = useAppStore(s => s.setBackgroundProgress)

  useEffect(() => {
    const handler = () => {
      const scrolled = window.scrollY
      const total    = document.body.scrollHeight - window.innerHeight
      const ratio    = total > 0 ? scrolled / total : 0
      const progress = minProgress + ratio * (maxProgress - minProgress)
      setBackgroundProgress(progress)
    }
    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [minProgress, maxProgress, setBackgroundProgress])
}
