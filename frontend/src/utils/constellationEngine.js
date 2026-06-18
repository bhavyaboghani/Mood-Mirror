const NODE_RADIUS_BASE = 3
const NODE_RADIUS_MAX  = 8
const LINE_DISTANCE    = 150
const FADE_SPEED       = 0.06

export function createConstellationEngine(canvas) {
  const ctx = canvas.getContext('2d')
  let nodes  = []
  let animId = null
  let width  = window.innerWidth
  let height = window.innerHeight

  function resize() {
    width  = canvas.width  = window.innerWidth
    height = canvas.height = window.innerHeight
  }

  function addWords(wordScores) {
    const meaningful = (wordScores || []).filter(w => Math.abs(w.score) > 0.05).slice(0, 15)
    meaningful.forEach(w => {
      const absScore = Math.abs(w.score)
      const color = w.sentiment === 'positive' ? '#FFB830'
                  : w.sentiment === 'negative' ? '#E63946'
                  : '#A8B2D0'
      nodes.push({
        x:           Math.random() * width,
        y:           Math.random() * height,
        vx:          (Math.random() - 0.5) * 0.5,
        vy:          (Math.random() - 0.5) * 0.5,
        radius:      NODE_RADIUS_BASE + absScore * NODE_RADIUS_MAX,
        color,
        alpha:       0,
        targetAlpha: 0.9,
        word:        w.word,
        score:       w.score,
        sentiment:   w.sentiment,
      })
    })
    if (nodes.length > 100) nodes = nodes.slice(-80)
  }

  function spawnAmbient(count = 40) {
    for (let i = 0; i < count; i++) {
      nodes.push({
        x:           Math.random() * width,
        y:           Math.random() * height,
        vx:          (Math.random() - 0.5) * 0.12,
        vy:          (Math.random() - 0.5) * 0.12,
        radius:      Math.random() * 1.2 + 0.4,
        color:       '#A8B2D0',
        alpha:       0,
        targetAlpha: Math.random() * 0.35 + 0.08,
        word:        '',
        score:       0,
        sentiment:   'neutral',
      })
    }
  }

  function clear() {
    nodes.forEach(n => { n.targetAlpha = 0 })
    setTimeout(() => {
      nodes = nodes.filter(n => n.radius < 2) // keep ambient stars
    }, 1200)
  }

  function drawNode(node) {
    if (node.alpha < 0.01) return
    ctx.save()
    ctx.globalAlpha = node.alpha

    // Outer glow
    const grd = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 4)
    grd.addColorStop(0, node.color + 'AA')
    grd.addColorStop(1, node.color + '00')
    ctx.fillStyle = grd
    ctx.beginPath()
    ctx.arc(node.x, node.y, node.radius * 4, 0, Math.PI * 2)
    ctx.fill()

    // Core
    ctx.fillStyle = node.color
    ctx.shadowColor = node.color
    ctx.shadowBlur = 6
    ctx.beginPath()
    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
    ctx.fill()

    ctx.restore()
  }

  function drawLines() {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j]
        if (a.alpha < 0.05 || b.alpha < 0.05) continue
        const dx = a.x - b.x, dy = a.y - b.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist > LINE_DISTANCE) continue
        const opacity = (1 - dist / LINE_DISTANCE) * 0.25 * Math.min(a.alpha, b.alpha)
        ctx.save()
        ctx.globalAlpha = opacity
        ctx.strokeStyle = a.color === b.color ? a.color : '#A8B2D0'
        ctx.lineWidth   = 0.7
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
        ctx.restore()
      }
    }
  }

  function tick() {
    ctx.clearRect(0, 0, width, height)

    nodes = nodes.filter(n => n.alpha > 0.005 || n.targetAlpha > 0)

    nodes.forEach(node => {
      node.alpha += (node.targetAlpha - node.alpha) * FADE_SPEED
      node.x += node.vx
      node.y += node.vy
      if (node.x < -20)        { node.x = width + 20 }
      if (node.x > width + 20) { node.x = -20 }
      if (node.y < -20)        { node.y = height + 20 }
      if (node.y > height + 20){ node.y = -20 }
    })

    drawLines()
    nodes.forEach(drawNode)
    animId = requestAnimationFrame(tick)
  }

  function start() {
    resize()
    window.addEventListener('resize', resize)
    tick()
  }

  function stop() {
    if (animId) cancelAnimationFrame(animId)
    window.removeEventListener('resize', resize)
  }

  return { start, stop, addWords, clear, spawnAmbient }
}
