import { useEffect, useRef } from 'react'
import { createConstellationEngine } from '../utils/constellationEngine.js'

export function useConstellation(canvasRef) {
  const engineRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const engine = createConstellationEngine(canvas)
    engineRef.current = engine
    engine.start()
    engine.spawnAmbient(35)
    return () => engine.stop()
  }, [canvasRef])

  return engineRef
}
