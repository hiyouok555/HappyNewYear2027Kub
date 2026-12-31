import { useEffect, useState, type CSSProperties } from 'react'
import { useReducedMotion } from 'framer-motion'
import { gift } from '../data/config'
import { Sticker, Spark } from '../components/Art'
import { Dialog, WithHeart } from '../components/Controls'
import { Confetti } from '../components/Sky'
import type { Next } from './Night'

const colors = ['#f38baa', '#b69ae6', '#78c8c4', '#f4ba67', '#88bfe0', '#eb6a85', '#abcc83', '#ef98d1']
const capsules = [
  [12, 50],
  [28, 42],
  [44, 46],
  [63, 42],
  [78, 51],
  [3, 65],
  [19, 61],
  [34, 62],
  [53, 65],
  [72, 63],
  [86, 68],
  [9, 80],
  [26, 79],
  [43, 79],
  [60, 80],
  [78, 81],
  [22, 23],
  [52, 24],
  [39, 28],
  [68, 29],
]
const config = gift.shop
const total = config.notes.length

export function CandyShop({
  next,
  bag,
  collect,
}: Next & { bag: number[]; collect: (i: number) => void }) {
  const [draw, setDraw] = useState<number | null>(null)
  const [history, setHistory] = useState(false)
  const reduced = useReducedMotion()
  const golden = bag.length === total
  const prize = bag.at(-1)
  const busy = draw !== null
  function getCandy() {
    if (busy) return
    const remaining = config.notes.map((_, i) => i).filter((i) => !bag.includes(i))
    setDraw(
      golden
        ? total
        : remaining.length
          ? remaining[Math.floor(Math.random() * remaining.length)]
          : Math.floor(Math.random() * total),
    )
  }
  useEffect(() => {
    if (draw === null) return
    const timer = setTimeout(
      () => {
        collect(draw)
        setDraw(null)
      },
      reduced ? 45 : 1550,
    )
    return () => clearTimeout(timer)
  }, [draw, reduced, collect])

  const label = golden ? config.gold : bag.length > total ? config.more : config.button
  return (
    <section className="scene day shop">
      <div className="awning" aria-hidden="true" />
      <div className="center-stage">
        <h1>{config.title}</h1>
        <p className="script">{config.subtitle}</p>
        <div className={'machine ' + (busy ? 'dispensing ' : '') + (golden ? 'golden' : '')}>
          <div className="lid">
            <Sticker name="ribbon" />
          </div>
          <div className="globe">
            {capsules.map(([x, y], i) => (
              <span
                className="ball"
                key={i}
                style={
                  {
                    left: x + '%',
                    top: y + '%',
                    '--flavor': colors[(i * 3) % 8],
                    rotate: ((i * 153) % 100) - 50 + 'deg',
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <div className="machine-base">
            <div className="slot" />
            <Spark />
            <Spark />
            <button className="knob" onClick={getCandy} disabled={busy} aria-label="Turn the candy knob">
              <span>♡</span>
            </button>
            <div className="chute">
              {busy && (
                <div
                  className="falling"
                  style={{ '--flavor': draw === total ? '#f7c441' : colors[draw % 8] } as CSSProperties}
                >
                  <i />
                  <i />
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="result" aria-live="polite">
          {prize !== undefined && !busy && (
            <div
              className={'script candy-note ' + (prize === total ? 'gold-note' : '')}
              key={bag.length}
            >
              {prize === total ? (
                <>
                  <Confetti />
                  <WithHeart text={config.bonus} />
                </>
              ) : (
                config.notes[prize]
              )}
            </div>
          )}
        </div>
        <button className={'button ' + (golden ? 'gold-button' : '')} onClick={getCandy} disabled={busy}>
          {label}
        </button>
        <div className="shop-controls">
          <button
            className="counter"
            disabled={!bag.length}
            aria-label={config.collection + ' ' + Math.min(total, bag.length) + ' of ' + total}
            onClick={() => setHistory(true)}
          >
            {config.count}: {Math.min(bag.length, total)}/{total}{' '}
            {bag.length > total ? '★' : bag.length ? '↗' : ''}
          </button>
          <button className="link" onClick={next}>
            {config.next}
          </button>
        </div>
      </div>
      {history && (
        <Dialog label={config.collection} close={() => setHistory(false)}>
          <h2 className="dialog-title mb-3">{config.collection}</h2>
          {Array.from(new Set(bag)).map((i) => (
            <p key={i} className="collected">
              <WithHeart text={config.notes[i] ?? config.bonus} />
            </p>
          ))}
        </Dialog>
      )}
    </section>
  )
}
