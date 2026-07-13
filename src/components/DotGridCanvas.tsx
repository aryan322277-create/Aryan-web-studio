import { useRef, useEffect } from 'react'
import { createNoise3D } from 'simplex-noise'

const noise3D = createNoise3D()

const CONFIG = {
  gridSpacing: 15,
  dotRadius: 4.5,
  mouseRadius: 200,
  mouseStrength: 200,
  leftAmplitude: 5.5,
  rightAmplitude: 2.5,
  springStiffness: 0.05,
  springDamping: 0.85,
}

function mapNoiseToRadius(
  noiseValue: number,
  amplitude: number,
  isLeft: boolean
): number {
  const adjustedNoise = (noiseValue + 1) * amplitude
  if (isLeft) {
    if (adjustedNoise < 0.1) return 0
    if (adjustedNoise < 0.4) return 0
    if (adjustedNoise < 0.6) return 0.5
    if (adjustedNoise < 0.8) return 1.5
    if (adjustedNoise < 1.0) return 3.0
    return 5.0
  } else {
    if (adjustedNoise < 0.1) return 0
    if (adjustedNoise < 0.4) return 0.1
    if (adjustedNoise < 0.6) return 0.5
    if (adjustedNoise < 0.8) return 1.0
    if (adjustedNoise < 1.0) return 1.8
    return 2.5
  }
}

export default function DotGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let cols = 0
    let rows = 0
    let time = 0
    let mouseX = 0
    let mouseY = 0
    let smoothMouseX = 0
    let smoothMouseY = 0
    let velX = 0
    let velY = 0
    let animId: number

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas!.offsetWidth
      height = canvas!.offsetHeight
      canvas!.width = width * dpr
      canvas!.height = height * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(width / CONFIG.gridSpacing)
      rows = Math.ceil(height / CONFIG.gridSpacing)
    }

    function onMouseMove(e: MouseEvent) {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    function draw() {
      if (!ctx) return

      ctx.clearRect(0, 0, width, height)
      time += 0.005

      const targetX = mouseX
      const targetY = mouseY
      const forceX = (targetX - smoothMouseX) * CONFIG.springStiffness
      const forceY = (targetY - smoothMouseY) * CONFIG.springStiffness
      velX = (velX + forceX) * CONFIG.springDamping
      velY = (velY + forceY) * CONFIG.springDamping
      smoothMouseX += velX
      smoothMouseY += velY

      ctx.fillStyle = '#d4a574'
      ctx.beginPath()

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * CONFIG.gridSpacing + CONFIG.gridSpacing / 2
          const y = row * CONFIG.gridSpacing + CONFIG.gridSpacing / 2

          const dx = x - smoothMouseX
          const dy = y - smoothMouseY
          const dist = Math.sqrt(dx * dx + dy * dy)
          const mouseFactor = Math.max(0, 1 - dist / CONFIG.mouseRadius)
          const mouseInfluence = mouseFactor * CONFIG.mouseStrength * 0.01

          const isLeft = col < cols / 2
          const amplitude = isLeft ? CONFIG.leftAmplitude : CONFIG.rightAmplitude

          const n = noise3D(
            col * 0.05 + mouseInfluence,
            row * 0.05 + mouseInfluence,
            time
          )

          const radius = mapNoiseToRadius(n, amplitude, isLeft)

          if (radius > 0.1) {
            ctx.moveTo(x + radius, y)
            ctx.arc(x, y, radius, 0, Math.PI * 2)
          }
        }
      }

      ctx.fill()
      animId = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
      role="presentation"
    />
  )
}
