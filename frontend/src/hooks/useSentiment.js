import { useState, useCallback, useRef } from 'react'
import { sentimentAPI } from '../services/api.js'
import useAppStore from '../store/useAppStore.js'
import { DEBOUNCE_MS } from '../utils/constants.js'

export function useSentiment() {
  const [loading, setLoading]   = useState(false)
  const [error,   setError]     = useState(null)
  const [result,  setResult]    = useState(null)
  const timerRef                = useRef(null)
  const setAnalysis             = useAppStore(s => s.setAnalysis)
  const setBackgroundProgress   = useAppStore(s => s.setBackgroundProgress)

  const analyze = useCallback((text) => {
    if (timerRef.current) clearTimeout(timerRef.current)
    if (!text || text.trim().length < 3) {
      setResult(null)
      setError(null)
      return
    }
    timerRef.current = setTimeout(async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await sentimentAPI.analyze(text)
        setResult(data)
        setAnalysis(data)
        // Drive background from compound score
        const progress = (data.compound + 1) / 2
        setBackgroundProgress(progress * 0.6) // max 0.6 in simulator
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }, DEBOUNCE_MS)
  }, [setAnalysis, setBackgroundProgress])

  return { analyze, result, loading, error }
}
