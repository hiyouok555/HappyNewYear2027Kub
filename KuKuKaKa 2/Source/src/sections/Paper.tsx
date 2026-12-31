import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useReducedMotion } from 'framer-motion'
import { gift } from '../data/config'
import { Envelope, useEnvelope } from '../components/Envelope'
import { Sticker } from '../components/Art'
import { Secret } from '../components/Controls'
import type { Next } from './Night'

function Handwriting({ text, delay, instant }: { text: string; delay: number; instant: boolean }) {
  return (
    <p>
      <span className="sr-only">{text}</span>
      {text.split(' ').map((word, i) => (
        <span
          aria-hidden="true"
          className={instant ? '' : 'ink'}
          key={i}
          style={{ animationDelay: delay + i * 115 + 'ms' }}
        >
          {word}{' '}
        </span>
      ))}
    </p>
  )
}

function LetterSheet({ next, read, markRead }: Next & { read: boolean; markRead: () => void }) {
  const l = gift.letter
  const reduced = useReducedMotion()
  const [heart, setHeart] = useState(false)
  const top = useRef<HTMLElement>(null)
  const show = read || !!reduced
  const delay = l.lines.map(
    (_, i) => 700 + l.lines.slice(0, i).join(' ').split(' ').length * 115 + i * 260,
  )
  const duration = delay.at(-1)! + l.lines.at(-1)!.split(' ').length * 115 + 400
  useEffect(() => {
    top.current?.focus({ preventScroll: true })
  }, [])
  useEffect(() => {
    if (show) return
    const timer = setTimeout(markRead, duration)
    return () => clearTimeout(timer)
  }, [show, duration, markRead])
  return (
    <>
      <article className="letter sheet" ref={top} tabIndex={-1} aria-label={l.to}>
        <Sticker name="flower" className="flower" />
        {!show &&
          createPortal(
            <button
              className="show-letter"
              onClick={() => {
                markRead()
                top.current?.focus({ preventScroll: true })
              }}
            >
              {l.show}
            </button>,
            document.body,
          )}
        {l.lines.map((line, i) => (
          <Handwriting key={i} text={line} delay={delay[i]} instant={show} />
        ))}
        <div className={'signature ' + (show ? '' : 'invisible')}>
          {l.signature}
          {gift.eggs.heart.enabled && (
            <button aria-label="A little heart" onClick={() => setHeart(true)}>
              ♡
            </button>
          )}
        </div>
      </article>
      <button className="button" onClick={next}>
        {l.next}
      </button>
      {heart && <Secret icon="heart" lines={gift.eggs.heart.lines} close={() => setHeart(false)} />}
    </>
  )
}

export function PersonalLetter({
  next,
  read,
  markRead,
}: Next & { read: boolean; markRead: () => void }) {
  const [opened, setOpened] = useState(false)
  const { opening, open } = useEnvelope(() => setOpened(true))
  useEffect(() => {
    if (opened) window.scrollTo(0, 0)
  }, [opened])
  return (
    <section className={'scene day desk ' + (opened ? 'reading' : '')}>
      {!opened ? (
        <div className={'paper-scene ' + (opening ? 'opening' : '')}>
          <button
            className="gift-mail"
            aria-label={gift.letter.prompt}
            disabled={opening}
            onClick={open}
          >
            <Envelope kind="addressed" />
            <span className="button">{gift.letter.prompt}</span>
          </button>
        </div>
      ) : (
        <LetterSheet next={next} read={read} markRead={markRead} />
      )}
    </section>
  )
}

export function TimeCapsule({ next }: Next) {
  const c = gift.capsule
  const [opened, setOpened] = useState(false)
  const { opening, open } = useEnvelope(() => setOpened(true))
  return (
    <section className="scene day capsule">
      <div className="center-stage">
        <h1>{c.title}</h1>
        {!opened ? (
          <div className={'paper-scene ' + (opening ? 'opening' : '')}>
            <button className="gift-mail" disabled={opening} onClick={open}>
              <Envelope kind="star" />
              <span className="button">{c.prompt}</span>
            </button>
          </div>
        ) : (
          <>
            <div className="sheet list" aria-live="polite">
              <Sticker name="star" className="star-sticker" />
              <h2>{c.heading}</h2>
              {c.list.map((line, i) => (
                <Handwriting instant={false} key={i} delay={700 + i * 800} text={line} />
              ))}
              <div className="list-end">{c.note}</div>
            </div>
            <button className="button" onClick={next}>
              {c.next}
            </button>
          </>
        )}
      </div>
    </section>
  )
}
