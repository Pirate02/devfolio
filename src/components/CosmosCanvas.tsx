import { useEffect, useRef } from 'react'

interface Star {
  x: number; y: number; r: number
  phase: number; speed: number; color: string
}
interface Nebula {
  x: number; y: number; color: string; r: number
}
interface Meteor {
  x: number; y: number; vx: number; vy: number
  len: number; alpha: number; life: number
}

export default function CosmosCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const ctx = cv.getContext('2d')!

    let W = 0, H = 0
    let stars: Star[] = []
    let nebulae: Nebula[] = []
    let meteors: Meteor[] = []
    let lastMeteor = 0
    let rafId = 0

    function resize() {
      W = cv.width = window.innerWidth
      H = cv.height = window.innerHeight
      initStars()
      initNebulae()
    }

    function initStars() {
      stars = []
      for (let i = 0; i < 280; i++) {
        stars.push({
          x: Math.random() * W, y: Math.random() * H,
          r: Math.random() * 1.4 + 0.2,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.006 + 0.002,
          color: Math.random() > 0.85 ? '#ff9955' : '#ffffff',
        })
      }
    }

    function initNebulae() {
      nebulae = [
        { x: W * 0.15, y: H * 0.3,  color: 'rgba(255,107,26,', r: W * 0.28 },
        { x: W * 0.8,  y: H * 0.6,  color: 'rgba(180,40,20,',  r: W * 0.22 },
        { x: W * 0.5,  y: H * 0.15, color: 'rgba(80,30,10,',   r: W * 0.35 },
        { x: W * 0.65, y: H * 0.85, color: 'rgba(255,80,10,',  r: W * 0.2  },
      ]
    }

    function spawnMeteor() {
      meteors.push({
        x: Math.random() * W * 1.5, y: -10,
        vx: -3 - Math.random() * 3,
        vy: 2 + Math.random() * 2,
        len: 60 + Math.random() * 80,
        alpha: 1, life: 1,
      })
    }

    function draw(t: number) {
      rafId = requestAnimationFrame(draw)
      ctx.fillStyle = '#04030a'
      ctx.fillRect(0, 0, W, H)

      nebulae.forEach((n, i) => {
        const ox = Math.sin(t * 0.0003 + i * 1.3) * 40
        const oy = Math.cos(t * 0.00025 + i * 0.9) * 30
        const g = ctx.createRadialGradient(n.x + ox, n.y + oy, 0, n.x + ox, n.y + oy, n.r)
        g.addColorStop(0,  n.color + '0.07)')
        g.addColorStop(0.5, n.color + '0.03)')
        g.addColorStop(1,  n.color + '0)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, W, H)
      })

      stars.forEach(s => {
        const a = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = s.color === '#ff9955'
          ? `rgba(255,153,85,${a})`
          : `rgba(255,255,255,${a})`
        ctx.fill()
      })

      if (t - lastMeteor > 4000 + Math.random() * 6000) {
        spawnMeteor()
        lastMeteor = t
      }
      meteors = meteors.filter(m => m.life > 0)
      meteors.forEach(m => {
        const grd = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * m.len / 4, m.y - m.vy * m.len / 4)
        grd.addColorStop(0, `rgba(255,107,26,${m.alpha})`)
        grd.addColorStop(1, 'rgba(255,107,26,0)')
        ctx.beginPath()
        ctx.moveTo(m.x, m.y)
        ctx.lineTo(m.x - m.vx * m.len / 4, m.y - m.vy * m.len / 4)
        ctx.strokeStyle = grd
        ctx.lineWidth = 1.5
        ctx.stroke()
        m.x += m.vx; m.y += m.vy; m.life -= 0.015; m.alpha = m.life
      })
    }

    window.addEventListener('resize', resize)
    resize()
    rafId = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, zIndex: -1 , pointerEvents: 'none'}}
    />
  )
}
