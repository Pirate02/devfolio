import { useEffect, useRef } from 'react'

export default function PixelAvatar() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const ctx = cv.getContext('2d')!
    const S = 10

    const p = [
      [0,0,0,0,0,3,3,3,3,3,3,0,0,0,0,0],
      [0,0,0,0,3,3,3,3,3,3,3,3,0,0,0,0],
      [0,0,0,3,3,4,4,3,3,4,4,3,3,0,0,0],
      [0,0,3,3,3,4,4,3,3,4,4,3,3,3,0,0],
      [0,0,3,3,3,3,3,3,3,3,3,3,3,3,0,0],
      [0,0,3,3,3,3,2,3,3,2,3,3,3,3,0,0],
      [0,0,3,3,3,3,3,2,2,3,3,3,3,3,0,0],
      [0,0,3,3,3,1,1,1,1,1,1,3,3,3,0,0],
      [0,0,0,3,3,3,3,3,3,3,3,3,3,0,0,0],
      [0,3,3,0,3,3,3,3,3,3,3,3,0,3,3,0],
      [0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,0],
      [0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,0],
      [0,0,0,0,3,3,3,0,0,3,3,3,0,0,0,0],
      [0,0,0,0,3,3,0,0,0,0,3,3,0,0,0,0],
      [0,0,0,0,3,3,0,0,0,0,3,3,0,0,0,0],
      [0,0,0,0,0,3,0,0,0,0,0,3,0,0,0,0],
    ]
    const cols: Record<number, string> = {
      1: '#ff6b1a',
      2: '#0a0a0a',
      3: '#ffd4a3',
      4: '#fafafa',
    }

    p.forEach((row, y) =>
      row.forEach((v, x) => {
        if (v === 0) return
        ctx.fillStyle = cols[v]
        ctx.fillRect(x * S, y * S, S, S)
      })
    )

    let frame = 0
    let rafId = 0
    function glowRing() {
      rafId = requestAnimationFrame(glowRing)
      frame++
      const a = 0.3 + 0.2 * Math.sin(frame * 0.04)
      cv.style.boxShadow = `0 0 ${20 + 10 * Math.sin(frame * 0.04)}px rgba(255,107,26,${a})`
    }
    glowRing()
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <div style={{ position: 'relative', width: 'fit-content' }}>
      {/* Orbit ring */}
      <div
        style={{
          position: 'absolute',
          inset: -32,
          border: '1px dashed rgba(255,107,26,0.15)',
          animation: 'spin 20s linear infinite',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 6, height: 6,
            background: 'var(--accent)',
            top: -3, left: '50%',
            transform: 'translateX(-50%)',
          }}
        />
      </div>

      {/* Avatar canvas */}
      <canvas
        ref={canvasRef}
        width={160}
        height={160}
        style={{
          width: 160,
          height: 160,
          imageRendering: 'pixelated',
          display: 'block',
          animation: 'border-glow 3s ease-in-out infinite',
        }}
      />

      {/* Corner accents */}
      {(['tl','tr','bl','br'] as const).map(pos => (
        <div
          key={pos}
          style={{
            position: 'absolute',
            width: 16, height: 16,
            ...(pos === 'tl' && { top: -8, left: -8 }),
            ...(pos === 'tr' && { top: -8, right: -8, transform: 'scaleX(-1)' }),
            ...(pos === 'bl' && { bottom: -8, left: -8, transform: 'scaleY(-1)' }),
            ...(pos === 'br' && { bottom: -8, right: -8, transform: 'scale(-1)' }),
          }}
        >
          {/* Horizontal bar */}
          <div style={{ position: 'absolute', width: 16, height: 2, top: 0, left: 0, background: 'var(--accent)' }} />
          {/* Vertical bar */}
          <div style={{ position: 'absolute', width: 2, height: 16, top: 0, left: 0, background: 'var(--accent)' }} />
        </div>
      ))}
    </div>
  )
}
