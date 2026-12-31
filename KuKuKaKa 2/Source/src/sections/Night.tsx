import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Arrow, Doodles, Spark } from '../components/Art'
import { Sky } from '../components/Sky'
import { Envelope, useEnvelope } from '../components/Envelope'
import { gift } from '../data/config'
import { Dialog, Quiz } from '../components/Controls'

export type Next = { next: () => void }

export function Opening({ next }: Next) {
  const o = gift.opening
  const { opening, open } = useEnvelope(next, true)
  return (
    <section className={'scene opener ' + (opening ? 'opening' : '')}>
      <Sky />
      <div className="opening-content">
        <h1>
          {o.hello} <em>{gift.recipient}.</em>
        </h1>
        <button className="mail-button" aria-label="Open the envelope" onClick={open} disabled={opening}>
          <Doodles />
          <Envelope />
        </button>
        <div className="greeting">
          <p>{o.line}</p>
          <p className="script">
            {o.joke}
            <Arrow />
          </p>
          <button className="button" onClick={open} disabled={opening}>
            {o.open}
          </button>
        </div>
      </div>
      <div className="paper-transition" aria-hidden="true" />
    </section>
  )
}

export function Celebration({ next }: Next) {
  const c = gift.celebration
  return (
    <section className="scene celebration">
      <Sky effect="fireworks" moon={false} />
      <div className="center-stage">
        <div className="year" aria-label={String(gift.year)}>
          {String(gift.year)
            .split('')
            .map((n, i) => (
              <span key={i} style={{ animationDelay: i * 0.14 + 's' }}>
                {n}
              </span>
            ))}
          <Spark />
          <Spark />
        </div>
        <h1>{c.greeting.replace('New Year', 'New\u00a0Year')}</h1>
        <p className="sub">{c.subtitle}</p>
        <p className="script">{c.note}</p>
        <button className="button" onClick={next}>
          {c.next}
        </button>
      </div>
    </section>
  )
}

export function MakeAWish({ next, done, finish }: Next & { done: boolean; finish: () => void }) {
  const w = gift.wish
  const [flying, setFlying] = useState(false)
  const reduced = useReducedMotion()
  function wish() {
    if (reduced) finish()
    else setFlying(true)
  }
  return (
    <section className="scene wishing">
      <Sky effect={flying ? 'wish' : 'quiet'} moon={false} />
      <div className="center-stage" aria-live="polite">
        {!done ? (
          <div className={'wish-before ' + (flying ? 'flying' : '')}>
            <h1>{w.title}</h1>
            <p className="sub">{w.subtitle}</p>
            <motion.div
              className="wish-star"
              animate={
                flying
                  ? {
                      x: [0, '-9vw', '39vw', '66vw'],
                      y: [0, '5vh', '-23vh', '-42vh'],
                      rotate: [0, -10, 55, 78],
                      opacity: [1, 1, 1, 0],
                    }
                  : {}
              }
              transition={{ duration: 1.75, times: [0, 0.22, 0.76, 1], ease: 'easeInOut' }}
              onAnimationComplete={() => {
                if (flying) {
                  setFlying(false)
                  finish()
                }
              }}
            >
              <svg viewBox="0 0 210 180" aria-hidden="true">
                <defs>
                  <linearGradient id="tail" x1="0" y1="1" x2=".9" y2="0">
                    <stop stopColor="#F8C8DC" stopOpacity="0" />
                    <stop offset="1" stopColor="#fff3b8" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#tail)"
                  d="M1 175Q80 138 131 33L177 91Q94 156 1 175M6 133Q65 117 113 53Q80 115 6 133"
                />
                <path
                  fill="#ffe5a1"
                  stroke="#fff6d9"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  d="M140 11 158 48 198 52 168 81 176 123 139 103 101 123 109 81 78 52 119 48Z"
                />
              </svg>
              {flying &&
                Array.from({ length: 28 }, (_, i) => (
                  <i
                    key={i}
                    style={{
                      top: 25 + (i % 6) * 6 + '%',
                      left: 50 + (i % 4) * 6 + '%',
                      animationDelay: i * 0.045 + 's',
                    }}
                  />
                ))}
            </motion.div>
            <button className="button" onClick={wish} disabled={flying}>
              {w.button}
            </button>
          </div>
        ) : (
          <div className="wish-after">
            <Spark className="w-10 mx-auto mb-6" />
            <h1>{w.made}</h1>
            <p className="sub">{w.kind}</p>
            <p className="script">{w.note}</p>
            <button className="button" onClick={next}>
              {w.next}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export function Finale({ replay }: { replay: () => void }) {
  const f = gift.finale
  const [modal, setModal] = useState<'quiz' | 'last' | null>(null)
  return (
    <section className="scene finale">
      <Sky effect="sunrise" moon={false} />
      <div className="center-stage">
        <div className="pair">
          <Spark />
          <Spark />
        </div>
        <h1>{f.title}</h1>
        {f.lines.map((line, i) => (
          <p key={line} className="sub" style={{ animationDelay: 1 + i * 0.65 + 's' }}>
            {line}
          </p>
        ))}
        <h2>{f.greeting}</h2>
        <p className="script">{f.signature}</p>
        <div className="end-actions flex flex-wrap justify-center gap-3">
          <button className="button" onClick={replay}>
            {f.replay}
          </button>
          <button className="button secondary" onClick={() => setModal('last')}>
            {f.secret}
          </button>
        </div>
      </div>
      {gift.eggs.quiz.enabled && (
        <footer>
          <button aria-label="A little question" onClick={() => setModal('quiz')}>
            ?
          </button>
        </footer>
      )}
      {modal === 'quiz' && <Quiz close={() => setModal(null)} />}
      {modal === 'last' && (
        <Dialog label={f.secret} close={() => setModal(null)}>
          <div className="tiny-envelope opening">
            <Envelope />
          </div>
          <div className="last-note">
            {f.inside.map((l) => (
              <p key={l} className="script mt-2">
                {l}
              </p>
            ))}
          </div>
        </Dialog>
      )}
    </section>
  )
}
