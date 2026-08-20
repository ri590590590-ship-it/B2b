'use client'

import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
}

/**
 * Immersive digital-showroom background.
 * A pseudo-3D warehouse aisle drawn on canvas (perspective racking with
 * glowing shelf strips, stock boxes and floating HUD inventory badges),
 * plus ambient particles. Reacts gently to mouse movement and scroll,
 * and degrades to a static gradient fallback on mobile / reduced motion.
 */
export default function Background3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.innerWidth < 768
    let animationId: number
    const rafEnabled = !(reduced || isMobile)

    const particles: Particle[] = []
    const badgeCount = isMobile ? 3 : 6

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const initParticles = () => {
      particles.length = 0
      const count = isMobile ? 18 : 40
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 2 + 0.6,
          opacity: Math.random() * 0.4 + 0.08,
        })
      }
    }

    // Deterministic pseudo-random for stable badge positions between frames
    let seed = 42
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
    const badges = Array.from({ length: badgeCount }, () => ({
      x: 0.08 + rand() * 0.84,
      y: 0.12 + rand() * 0.72,
      r: 0.02 + rand() * 0.028,
      label: String(Math.floor(10 + rand() * 89)),
      pulse: rand() * Math.PI * 2,
    }))

    let mouseX = 0.5
    let mouseY = 0.5
    void mouseY
    let scrollF = 0
    const onMouse = (e: MouseEvent) => {
      mouseX = e.clientX / window.innerWidth
      mouseY = e.clientY / window.innerHeight
    }
    const onScroll = () => {
      scrollF = Math.min(window.scrollY / window.innerHeight, 1)
    }
    if (rafEnabled) {
      window.addEventListener('mousemove', onMouse, { passive: true })
      window.addEventListener('scroll', onScroll, { passive: true })
    }

    const drawStatic = () => {
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height)
      g.addColorStop(0, '#060A14')
      g.addColorStop(0.45, '#0E1526')
      g.addColorStop(1, '#121A2E')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    const drawAisle = (t: number) => {
      const w = canvas.width
      const h = canvas.height
      const cx = w * (0.5 + (mouseX - 0.5) * 0.06)
      const shift = scrollF * 30
      const vp = { x: cx, y: h * 0.46 + shift * 0.1 }
      const horizon = h * 0.46

      // Floor glow
      const fg = ctx.createLinearGradient(0, horizon, 0, h)
      fg.addColorStop(0, 'rgba(27, 63, 191, 0.32)')
      fg.addColorStop(1, 'rgba(16, 16, 48, 0.9)')
      ctx.fillStyle = fg
      ctx.fillRect(0, horizon, w, h - horizon)

      // Left rack: 4 bays receding toward vanishing point
      for (let bay = 0; bay < 4; bay++) {
        const depth = 1 - bay / 4
        const bx0 = vp.x - w * 0.55 * depth
        const bx1 = vp.x - w * 0.16 * depth
        const by0 = horizon - horizon * 0.05 * depth - h * 0.34 * depth
        const by1 = horizon + h * 0.45 * depth

        ctx.fillStyle = `rgba(51, 102, 255, ${0.1 + depth * 0.12})`
        ctx.fillRect(bx0, by0, bx1 - bx0, by1 - by0)

        ctx.fillStyle = `rgba(192, 192, 192, ${0.12 + depth * 0.14})`
        for (let u = 0; u <= 3; u++) {
          const ux = bx0 + ((bx1 - bx0) * u) / 3
          ctx.fillRect(ux - 1.5, by0, 3, by1 - by0)
        }

        for (let s = 0; s <= 4; s++) {
          const sy = by0 + ((by1 - by0) * s) / 4
          ctx.fillStyle = `rgba(0, 255, 102, ${0.1 + depth * 0.12})`
          ctx.fillRect(bx0 + 2, sy - 1.5, bx1 - bx0 - 4, 3)
          ctx.fillStyle = `rgba(255, 255, 255, ${0.05 + depth * 0.08})`
          ctx.fillRect(bx0 + 2, sy - 4, bx1 - bx0 - 4, 1.5)
        }

        for (let s = 0; s < 4; s++) {
          const sy = by0 + ((by1 - by0) * s) / 4
          const boxes = 4 - bay
          for (let b = 0; b < boxes; b++) {
            const bw = ((bx1 - bx0) / (boxes + 1)) * 0.55
            const bh = bw * 0.7
            const bx = bx0 + ((bx1 - bx0) * (b + 0.5)) / boxes - bw / 2
            const byy = sy - bh - 1
            const shade = 0.55 + (b % 3) * 0.1
            ctx.fillStyle = `rgba(${210 * shade}, ${184 * shade}, ${140 * shade}, ${0.16 + depth * 0.2})`
            ctx.fillRect(bx, byy, bw, bh)
            ctx.fillStyle = 'rgba(255,255,255,0.05)'
            ctx.fillRect(bx, byy, bw, 2)
          }
        }
      }

      // Right rack (mirrored, slightly dimmer)
      for (let bay = 0; bay < 4; bay++) {
        const depth = 1 - bay / 4
        const bx0 = vp.x + w * 0.16 * depth
        const bx1 = vp.x + w * 0.55 * depth
        const by0 = horizon - horizon * 0.05 * depth - h * 0.34 * depth
        const by1 = horizon + h * 0.45 * depth
        ctx.fillStyle = `rgba(51, 102, 255, ${0.08 + depth * 0.1})`
        ctx.fillRect(bx0, by0, bx1 - bx0, by1 - by0)
        for (let s = 0; s <= 4; s++) {
          const sy = by0 + ((by1 - by0) * s) / 4
          ctx.fillStyle = `rgba(0, 255, 102, ${0.07 + depth * 0.1})`
          ctx.fillRect(bx0 + 2, sy - 1.5, bx1 - bx0 - 4, 3)
        }
        for (let s = 0; s < 4; s++) {
          const sy = by0 + ((by1 - by0) * s) / 4
          const bw = (bx1 - bx0) * 0.32
          const bh = bw * 0.7
          const bx = bx0 + (bx1 - bx0) * 0.2
          ctx.fillStyle = `rgba(210, 184, 140, ${0.13 + depth * 0.16})`
          ctx.fillRect(bx, sy - bh - 1, bw, bh)
        }
      }

      // Overhead pendant lights receding into the distance
      for (let i = 0; i < 5; i++) {
        const depth = 1 - i / 5
        const lx = vp.x + w * 0.02 * (i - 2.5) * depth
        const ly = h * 0.12 + (horizon - h * 0.12) * (1 - depth)
        const r = 2 + 10 * depth
        const glow = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 4)
        glow.addColorStop(0, `rgba(255, 255, 255, ${0.35 * depth + 0.05})`)
        glow.addColorStop(1, 'transparent')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(lx, ly, r * 4, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = `rgba(255, 255, 255, ${0.4 + depth * 0.3})`
        ctx.beginPath()
        ctx.arc(lx, ly, r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Floor center line (vanishing axis)
      ctx.strokeStyle = 'rgba(0, 255, 102, 0.1)'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(vp.x, vp.y)
      ctx.lineTo(cx, h)
      ctx.stroke()

      // Floating HUD inventory badges
      badges.forEach((b) => {
        const bx = vp.x + w * 0.6 * (b.x - 0.5) * (1 + (1 - b.y) * 0.4)
        const by = horizon - horizon * 0.7 * b.y + Math.sin(t / 900 + b.pulse) * 8
        const br = Math.max(10, b.r * w)
        const pulse = 0.55 + 0.45 * Math.sin(t / 600 + b.pulse)
        const bg = ctx.createRadialGradient(bx, by - br * 0.3, 0, bx, by, br)
        bg.addColorStop(0, `rgba(0, 255, 102, ${0.55 * pulse})`)
        bg.addColorStop(0.7, `rgba(34, 139, 34, ${0.32 * pulse})`)
        bg.addColorStop(1, 'rgba(34, 139, 34, 0)')
        ctx.fillStyle = bg
        ctx.beginPath()
        ctx.arc(bx, by, br, 0, Math.PI * 2)
        ctx.fill()
        ctx.font = `700 ${Math.max(10, br * 0.85)}px 'Space Grotesk', sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = `rgba(4, 18, 10, ${0.5 + 0.5 * pulse})`
        ctx.fillText(b.label, bx, by + 0.5)
      })
    }

    const drawParticles = () => {
      particles.forEach((p) => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(192, 192, 192, ${p.opacity})`
        ctx.fill()
      })
    }

    const drawVignette = () => {
      const vg = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        Math.min(canvas.width, canvas.height) * 0.3,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) * 0.75
      )
      vg.addColorStop(0, 'rgba(0,0,0,0)')
      vg.addColorStop(1, 'rgba(4, 6, 16, 0.55)')
      ctx.fillStyle = vg
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    const animate = (t: number) => {
      drawStatic()
      drawAisle(t)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10) p.x = canvas.width + 10
        if (p.x > canvas.width + 10) p.x = -10
        if (p.y < -10) p.y = canvas.height + 10
        if (p.y > canvas.height + 10) p.y = -10
      })
      drawParticles()
      drawVignette()
      if (rafEnabled) animationId = requestAnimationFrame(animate)
    }

    resize()
    initParticles()
    if (rafEnabled) {
      animationId = requestAnimationFrame(animate)
    } else {
      // Static fallback (mobile / reduced motion)
      drawStatic()
      drawAisle(0)
      drawParticles()
      drawVignette()
    }

    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('scroll', onScroll)
      if (animationId) cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <canvas ref={canvasRef} className="h-full w-full" />
      {/* Content-support overlay: keeps text readable without hiding the scene */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950/70 via-dark-950/30 to-dark-950/85" />
      <div className="grid-pattern absolute inset-0 opacity-[0.14]" />
    </div>
  )
}
