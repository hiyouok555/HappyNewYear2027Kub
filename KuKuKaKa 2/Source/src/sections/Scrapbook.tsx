import { useState } from 'react'
import { gift, type Memory } from '../data/config'
import { Dialog, Secret } from '../components/Controls'
import { Sticker } from '../components/Art'
import { Confetti } from '../components/Sky'
import type { Next } from './Night'

function Photo({ memory, index }: { memory: Memory; index: number }) {
  const [broken, setBroken] = useState(false)
  const custom = memory.photo && !broken
  return (
    <span className="photo">
      {custom ? (
        <img src={memory.photo} loading="lazy" onError={() => setBroken(true)} alt={memory.alt} />
      ) : (
        <img
          src={gift.art.album}
          loading="lazy"
          className="painted-photo"
          alt={memory.title}
          style={{ left: index % 2 ? '-100%' : '0', top: index > 1 ? '-100%' : '0' }}
        />
      )}
    </span>
  )
}

function MemoryDetail({ index, close }: { index: number; close: () => void }) {
  const [flipped, setFlipped] = useState(false)
  const m = gift.album.memories[index]
  return (
    <Dialog label={m.title} close={close} className="detail">
      <button className="flip-wrap" onClick={() => setFlipped(!flipped)} aria-pressed={flipped}>
        <span className={'flip ' + (flipped ? 'turned' : '')}>
          <span className="polaroid face" aria-hidden={flipped}>
            <Photo memory={m} index={index} />
            <strong>{m.title}</strong>
            <span className="caption">{m.caption}</span>
          </span>
          <span className="face back script" aria-hidden={!flipped}>
            <Sticker name="heart" className="w-12 mb-4" />
            {m.note}
            <small className="mt-5">{gift.letter.signature}</small>
          </span>
        </span>
        <span className="flip-label">↻ {flipped ? gift.album.back : gift.album.flip}</span>
      </button>
    </Dialog>
  )
}

export function Memories({ next }: Next) {
  const a = gift.album
  const [index, setIndex] = useState<number | null>(null)
  const [secret, setSecret] = useState(false)
  return (
    <section className="scene day memories">
      <div className="scrapbook">
        <div className="binding" aria-hidden="true" />
        <div className="album-top">
          <Sticker name="ribbon" className="bow" />
          <h1>{a.title}</h1>
          <p className="script">{a.subtitle}</p>
          {gift.eggs.candy.enabled && (
            <button aria-label="A tiny candy" className="tiny-candy" onClick={() => setSecret(true)}>
              <Sticker name="candy" />
            </button>
          )}
        </div>
        <div className="photos grid grid-cols-2 lg:grid-cols-4">
          {a.memories.map((m, i) => (
            <button
              key={m.title}
              className="polaroid"
              onClick={() => setIndex(i)}
              aria-label={'Expand ' + m.title}
            >
              <span className="tape" />
              <Photo memory={m} index={i} />
              <strong>{m.title}</strong>
              <small>
                {m.date} · 0{i + 1}
              </small>
            </button>
          ))}
        </div>
        <p className="hint">{a.hint}</p>
        <Sticker name="milk" className="milk" />
        <button className="button" onClick={next}>
          {a.next}
        </button>
      </div>
      {index !== null && <MemoryDetail index={index} close={() => setIndex(null)} />}
      {secret && <Secret lines={gift.eggs.candy.lines} icon="candy" close={() => setSecret(false)} />}
    </section>
  )
}

const icons = ['berry', 'cherries', 'candy', 'star', 'heart', 'ribbon']
export function LittleThings({
  next,
  seen,
  discover,
}: Next & { seen: number[]; discover: (i: number) => void }) {
  const l = gift.likes
  const [turned, setTurned] = useState<number[]>([])
  const [bonus, setBonus] = useState(false)
  const [burst, setBurst] = useState(false)
  function flip(i: number) {
    setTurned((t) => (t.includes(i) ? t.filter((n) => n !== i) : [...t, i]))
    if (!seen.includes(i)) {
      discover(i)
      if (seen.length + 1 === l.notes.length) setBurst(true)
    }
  }
  return (
    <section className="scene day likes">
      <div className="center-stage">
        <h1>{l.title}</h1>
        <p className="script">{l.subtitle}</p>
        <div className="collection grid grid-cols-2 sm:grid-cols-3">
          {l.notes.map((note, i) => {
            const up = turned.includes(i)
            return (
              <button
                className="flip-wrap"
                onClick={() => flip(i)}
                key={note}
                aria-label={up ? note : 'Open note ' + (i + 1)}
                aria-pressed={up}
              >
                <span className={'flip ' + (up ? 'turned' : '')}>
                  <span className="face" aria-hidden={up}>
                    <small className="script">0{i + 1}</small>
                    <Sticker name={icons[i % icons.length]} />
                    {seen.includes(i) && <span className="found">♡</span>}
                  </span>
                  <span className="face back script" aria-hidden={!up}>
                    {note}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
        <p className="counter" aria-live="polite">
          {seen.length} / {l.notes.length} {l.discovered}
        </p>
        {seen.length === l.notes.length && (
          <>
            {burst && <Confetti />}
            <button
              className="bonus script"
              aria-expanded={bonus}
              onClick={() => {
                setBonus(!bonus)
                setBurst(false)
              }}
            >
              {!bonus ? (
                <>
                  <img src={gift.art.mail} alt="" width="38" />
                  {l.secret} <span>07</span>
                </>
              ) : (
                <>
                  {l.reward}
                  <Confetti />
                </>
              )}
            </button>
          </>
        )}
        <button className="button" onClick={next}>
          {l.next}
        </button>
      </div>
    </section>
  )
}
