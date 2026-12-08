'use client'

import { useEffect, useRef } from 'react'

// Red rain for the story pages. Red teardrops fall behind the words, mostly in
// the margins on either side of the text. Each one lands at the foot of the
// screen and leaves a mark on the ground. A fresh mark is red; as it ages it
// warms toward gold, so over a visit the ground changes because of the rain.
//
// It sits behind the text, takes no clicks, pauses when the tab is hidden, and
// shows only the still ground (no falling drops) for anyone who has asked their
// device to reduce motion.

type Drop = { x: number; y: number; v: number; len: number; alpha: number }
type Splash = { x: number; y: number; r: number; life: number }
type Bead = { x: number; y: number; vx: number; vy: number; life: number }
type Mark = { x: number; w: number; age: number }

const RED = [196, 58, 26] // heartfire
const GOLD = [212, 168, 83] // glow
const PROSE = 672 // the width of the text column (42rem)

export default function RedRain() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0
    let H = 0
    let dpr = 1
    const drops: Drop[] = []
    const splashes: Splash[] = []
    const beads: Bead[] = []
    const marks: Mark[] = []
    let raf = 0
    let last = performance.now()
    let sinceSpawn = 0

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = window.innerWidth
      H = window.innerHeight
      canvas!.width = W * dpr
      canvas!.height = H * dpr
      canvas!.style.width = `${W}px`
      canvas!.style.height = `${H}px`
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    // Most drops fall in the margins beside the text; a few fall faintly across it.
    function spawn() {
      const col = Math.min(PROSE, W * 0.86)
      const left = (W - col) / 2
      const inMargin = W - col > 80 && Math.random() < 0.75
      let x: number
      let alpha: number
      if (inMargin) {
        const side = Math.random() < 0.5
        x = side ? Math.random() * left : left + col + Math.random() * left
        alpha = 0.7 + Math.random() * 0.3
      } else {
        x = Math.random() * W
        alpha = 0.22 + Math.random() * 0.16
      }
      drops.push({ x, y: -20, v: 120 + Math.random() * 120, len: 6 + Math.random() * 4, alpha })
    }

    function land(x: number, alpha: number) {
      const ground = H - 6
      splashes.push({ x, y: ground, r: 2, life: 1 })
      for (let i = 0; i < 3; i++) {
        beads.push({ x, y: ground, vx: (Math.random() - 0.5) * 60, vy: -40 - Math.random() * 50, life: 1 })
      }
      // The ground remembers. Nearby marks grow; otherwise a new one begins.
      const near = marks.find((m) => Math.abs(m.x - x) < m.w * 0.6)
      if (near) {
        near.w = Math.min(near.w + 4 * alpha, 140)
        near.age = Math.max(0, near.age - 0.15) // fresh rain reddens it again, a little
      } else {
        marks.push({ x, w: 18 + 14 * alpha, age: 0 })
        if (marks.length > 70) marks.shift()
      }
    }

    // A true teardrop: a fine point above, a full round belly below.
    function drawTear(d: Drop) {
      const [r, g, b] = RED
      const rad = d.len // belly radius
      const h = rad * 3.4 // tip to bottom
      const x = d.x
      const y = d.y // the bottom of the drop
      const cy = y - rad
      // a faint wake above the drop
      const wake = ctx!.createLinearGradient(x, y - h - rad * 4, x, y - h)
      wake.addColorStop(0, `rgba(${r},${g},${b},0)`)
      wake.addColorStop(1, `rgba(${r},${g},${b},${d.alpha * 0.25})`)
      ctx!.strokeStyle = wake
      ctx!.lineWidth = 1
      ctx!.beginPath()
      ctx!.moveTo(x, y - h - rad * 4)
      ctx!.lineTo(x, y - h)
      ctx!.stroke()
      // the body, darker at the tip and fuller at the belly
      const body = ctx!.createLinearGradient(x, y - h, x, y)
      body.addColorStop(0, `rgba(${r},${g},${b},${d.alpha * 0.55})`)
      body.addColorStop(1, `rgba(${r},${g},${b},${d.alpha})`)
      ctx!.fillStyle = body
      ctx!.beginPath()
      ctx!.moveTo(x, y - h)
      ctx!.bezierCurveTo(x + rad * 0.15, y - h * 0.62, x + rad, cy - rad * 0.9, x + rad, cy)
      ctx!.arc(x, cy, rad, 0, Math.PI)
      ctx!.bezierCurveTo(x - rad, cy - rad * 0.9, x - rad * 0.15, y - h * 0.62, x, y - h)
      ctx!.closePath()
      ctx!.fill()
      // a small light caught in the drop
      ctx!.fillStyle = `rgba(245,220,200,${d.alpha * 0.35})`
      ctx!.beginPath()
      ctx!.ellipse(x - rad * 0.35, cy - rad * 0.2, rad * 0.22, rad * 0.4, -0.3, 0, Math.PI * 2)
      ctx!.fill()
    }

    function drawGround() {
      // a faint horizon that deepens as more rain has fallen
      const depth = Math.min(marks.length / 40, 1)
      const hz = ctx!.createLinearGradient(0, H - 70, 0, H)
      hz.addColorStop(0, 'rgba(10,10,10,0)')
      hz.addColorStop(1, `rgba(139,37,0,${0.08 + 0.12 * depth})`)
      ctx!.fillStyle = hz
      ctx!.fillRect(0, H - 70, W, 70)

      for (const m of marks) {
        const t = Math.min(m.age, 1) // 0 = fresh red, 1 = gold
        const c = RED.map((v, i) => Math.round(v + (GOLD[i] - v) * t))
        const g = ctx!.createRadialGradient(m.x, H, 0, m.x, H, m.w)
        g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${0.32 - 0.1 * t})`)
        g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`)
        ctx!.fillStyle = g
        ctx!.beginPath()
        ctx!.ellipse(m.x, H, m.w, m.w * 0.35, 0, Math.PI, 0)
        ctx!.fill()
      }
    }

    function frame(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx!.clearRect(0, 0, W, H)

      const every = W < 640 ? 0.6 : 0.28
      sinceSpawn += dt
      if (sinceSpawn > every) {
        sinceSpawn = 0
        spawn()
      }

      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]
        d.v += 260 * dt // they gather speed as they fall
        d.y += d.v * dt
        if (d.y >= H - 6) {
          land(d.x, d.alpha)
          drops.splice(i, 1)
        } else drawTear(d)
      }

      for (let i = splashes.length - 1; i >= 0; i--) {
        const s = splashes[i]
        s.r += 40 * dt
        s.life -= 1.8 * dt
        if (s.life <= 0) { splashes.splice(i, 1); continue }
        ctx!.strokeStyle = `rgba(${RED.join(',')},${0.5 * s.life})`
        ctx!.lineWidth = 1
        ctx!.beginPath()
        ctx!.ellipse(s.x, s.y, s.r, s.r * 0.3, 0, Math.PI, 0)
        ctx!.stroke()
      }

      for (let i = beads.length - 1; i >= 0; i--) {
        const b = beads[i]
        b.vy += 300 * dt
        b.x += b.vx * dt
        b.y += b.vy * dt
        b.life -= 2.2 * dt
        if (b.life <= 0 || b.y > H) { beads.splice(i, 1); continue }
        ctx!.fillStyle = `rgba(${RED.join(',')},${0.6 * b.life})`
        ctx!.beginPath()
        ctx!.arc(b.x, b.y, 1.2, 0, Math.PI * 2)
        ctx!.fill()
      }

      for (const m of marks) m.age = Math.min(m.age + dt / 40, 1) // about forty seconds from red to gold
      drawGround()
      raf = requestAnimationFrame(frame)
    }

    resize()
    window.addEventListener('resize', resize)

    if (still) {
      // No motion: a quiet, already-changed ground.
      for (let i = 0; i < 14; i++) marks.push({ x: Math.random() * W, w: 30 + Math.random() * 60, age: 0.6 + Math.random() * 0.4 })
      drawGround()
      return () => window.removeEventListener('resize', resize)
    }

    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }
    document.addEventListener('visibilitychange', onVis)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0" />
}
