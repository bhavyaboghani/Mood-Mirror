import { useRef, useEffect } from 'react'
import { useConstellation } from '../../hooks/useConstellation.js'

export default function ConstellationCanvas({ engineRef: externalRef }) {
  const canvasRef   = useRef(null)
  const internalRef = useConstellation(canvasRef)

  useEffect(() => {
    if (externalRef && internalRef.current) {
      externalRef.current = internalRef.current
    }
  }, [externalRef, internalRef])

  return (
    <canvas
      ref={canvasRef}
      id="constellation-canvas"
      aria-hidden="true"
    />
  )
}
