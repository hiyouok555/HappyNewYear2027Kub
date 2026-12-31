import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Moon, Spark } from './Art'
import { gift } from '../data/config'
import { Secret } from './Controls'

type Effect = 'quiet' | 'fireworks' | 'wish' | 'sunrise'
const palette = [gift.theme.gold, gift.theme.milk, gift.theme.lavender, '#fff9d9', '#ff99c1']

// Draw only the glowing points and trails. The painted sky stays on its own layer.
function Particles({ effect }: { effect: Effect }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const element = canvas.current!
    const ctx = element.getContext('2d')
    if (!ctx) return
    let w = 0,
      h = 0,
      frame = 0,
      last = 0,
      time = 0,
      next = 0,
      burst = 0
    const stars = Array.from({ length: 235 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.32 + Math.random() ** 3 * 1.35,
      t: Math.random() * 6.28,
    }))
    const flecks = Array.from({ length: 54 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      s: Math.random() + 0.3,
      c: palette[i % 5],
    }))
    const sparks: {
      x: number
      y: number
      dx: number
      dy: number
      col: string
      born: number
      life: number
    }[] = []
    function bloom(x: number, y: number, radius: number) {
      const col = palette[burst % palette.length]
      for (let i = 0; i < 116; i++) {
        const a = i * 2.39996,
          d = radius * (i % 4 === 0 ? 0.45 : 0.78 + Math.random() * 0.22)
        sparks.push({
          x,
          y,
          dx: d * Math.cos(a),
          dy: d * Math.sin(a),
          col: i % 6 ? col : '#fff6df',
          born: time,
          life: 1.5 + Math.random() * 0.9,
        })
      }
      burst++
    }
    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75)
      w = element.clientWidth
      h = element.clientHeight
      element.width = w * ratio
      element.height = h * ratio
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (reduced) paint(0)
    }
    function paint(now: number) {
      const c = ctx!
      if (!reduced) time += Math.min((now - last) / 1000, 0.05)
      last = now
      c.clearRect(0, 0, w, h)
      for (let i = 0; i < (w < 600 ? 140 : stars.length); i++) {
        const s = stars[i]
        c.globalAlpha = 0.55 + 0.4 * Math.cos(time * 1.3 + s.t)
        c.fillStyle = i % 3 ? '#fff5d4' : '#f9ccff'
        c.beginPath()
        c.arc(s.x * w, s.y * h + Math.sin(s.t + time * 0.35) * 4, s.r, 0, Math.PI * 2)
        c.fill()
      }
      if (effect === 'fireworks') {
        for (const f of flecks) {
          c.save()
          c.globalAlpha = 0.62
          c.fillStyle = f.c
          c.translate(f.x * w + 16 * Math.sin(f.s * time), ((f.y + time * 0.075 * f.s) % 1) * h)
          c.rotate(time * f.s * 2)
          c.fillRect(0, 0, 3, Math.sin(f.x * 6 + time) * 9)
          c.restore()
        }
      }
      if (time >= next && effect !== 'quiet') {
        const r = Math.min(w * 0.23, h * 0.22)
        if (effect === 'fireworks') {
          bloom(
            w * (burst % 2 ? 0.79 : 0.19),
            h * (0.13 + Math.random() * (w < 600 ? 0.19 : 0.34)),
            r * (0.76 + Math.random() * 0.48),
          )
          next = time + 1.04
        } else if ((effect === 'wish' && time > 1) || (effect === 'sunrise' && time > 2)) {
          bloom(0.79 * w, h * 0.26, r * 0.7)
          next = Infinity
        }
      }
      c.lineWidth = 1.5
      c.lineCap = 'round'
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i],
          age = time - p.born,
          t = age / p.life
        if (t > 1) {
          sparks.splice(i, 1)
          continue
        }
        const d = 1 - Math.pow(1 - t, 3),
          tail = 1 - Math.pow(1 - Math.max(t - 0.07, 0), 3)
        c.globalAlpha = Math.min(0.96, 2 * (1 - t)) * (0.8 + 0.19 * Math.cos(11 * age + i))
        c.strokeStyle = p.col
        c.beginPath()
        c.moveTo(p.x + p.dx * tail, p.y + p.dy * tail + Math.max(0, age - 0.1) ** 2 * 14)
        const x = p.x + p.dx * d,
          y = p.y + p.dy * d + age * age * 14
        c.lineTo(x, y)
        c.stroke()
        if (i % 3 === 0) {
          c.fillStyle = '#fff4d1'
          c.beginPath()
          c.arc(x, y, 1.45, 0, Math.PI * 2)
          c.fill()
        }
      }
      if (!reduced) frame = requestAnimationFrame(paint)
    }
    function resume() {
      cancelAnimationFrame(frame)
      if (!document.hidden && !reduced) frame = requestAnimationFrame(paint)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    resize()
    resume()
    document.addEventListener('visibilitychange', resume)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', resume)
    }
  }, [effect, reduced])
  return <canvas ref={canvas} className="particles" aria-hidden="true" />
}

const glints = [
  [8, 31, 17],
  [15, 59, 24],
  [23, 40, 10],
  [28, 21, 14],
  [5, 73, 9],
  [32, 68, 12],
  [67, 14, 12],
  [82, 48, 20],
  [90, 37, 10],
  [87, 70, 18],
  [74, 61, 9],
  [93, 21, 11],
  [41, 7, 9],
  [55, 88, 13],
]
export function Sky({ effect = 'quiet', moon = true }: { effect?: Effect; moon?: boolean }) {
  const [secret, setSecret] = useState(false)
  const reduced = useReducedMotion()
  const plate = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (reduced || !matchMedia('(pointer:fine)').matches) return
    function move(e: PointerEvent) {
      if (plate.current)
        plate.current.style.translate =
          (e.clientX / innerWidth - 0.5) * 15 + 'px ' + (e.clientY / innerHeight - 0.5) * 10 + 'px'
    }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [reduced])
  return (
    <>
      <div className={'sky ' + effect} aria-hidden="true">
        <div className="paint" ref={plate} />
        {effect === 'sunrise' && <div className="dawn" />}
        <Particles effect={effect} />
        {moon && <Moon />}
        {glints.map(([x, y, s], i) => (
          <Spark
            key={x}
            className="glint"
            style={{ left: x + '%', top: y + '%', width: s, animationDelay: -i * 0.79 + 's' }}
          />
        ))}
        <i className="meteor" />
        <i className="meteor second" />
      </div>
      {gift.eggs.star.enabled && effect !== 'sunrise' && (
        <button className="secret-star" aria-label="A curious star" onClick={() => setSecret(true)}>
          <Spark />
        </button>
      )}
      {secret && <Secret icon="star" lines={gift.eggs.star.lines} close={() => setSecret(false)} />}
    </>
  )
}

export function Confetti() {
  const reduced = useReducedMotion()
  if (reduced) return null
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 42 }, (_, i) => (
        <i
          key={i}
          style={{
            background: palette[i % 5],
            rotate: i * 137.5 + 'deg',
            animationDelay: (i % 8) * 0.04 + 's',
          }}
        />
      ))}
    </div>
  )
}
