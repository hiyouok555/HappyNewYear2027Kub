import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { gift } from '../data/config'
import { Spark, Sticker } from './Art'

export function Dialog({
  label,
  children,
  close,
  className = '',
}: {
  label: string
  children: ReactNode
  close: () => void
  className?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    const trigger = document.activeElement as HTMLElement | null
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = ''
      trigger?.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={'dialog ' + className}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="dialog-sheet">
        <button className="close" aria-label="Close" onClick={close}>
          ×
        </button>
        {children}
      </div>
    </dialog>
  )
}

export function Secret({ lines, icon, close }: { lines: string[]; icon: string; close: () => void }) {
  return (
    <Dialog label="A secret note" close={close}>
      <Sticker name={icon} className="mx-auto w-16" />
      <div className="floating-hearts" aria-hidden="true">
        <i>♡</i>
        <i>♡</i>
        <i>♡</i>
      </div>
      {lines.map((line, i) => (
        <p className={i === 0 ? 'dialog-title' : 'script mt-3'} key={line}>
          {line}
        </p>
      ))}
    </Dialog>
  )
}

// Isolate the symbol so it keeps the same glyph after Thai on Windows.
export function WithHeart({ text }: { text: string }) {
  return text.endsWith('♡') ? (
    <>
      {text.slice(0, -1)}
      <bdi lang="en" className="symbol">
        ♡
      </bdi>
    </>
  ) : (
    <>{text}</>
  )
}

export function Quiz({ close }: { close: () => void }) {
  const q = gift.eggs.quiz
  const [right, setRight] = useState(false)
  const [clicks, setClicks] = useState(0)
  const crown = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (right) crown.current?.focus({ preventScroll: true })
  }, [right])
  return (
    <Dialog label={q.question} close={close}>
      {!right ? (
        <>
          <h2 className="dialog-title mb-5">{q.question}</h2>
          {q.choices.map((c) => (
            <button key={c} className="choice" onClick={() => setRight(true)}>
              {c}
            </button>
          ))}
        </>
      ) : (
        <div aria-live="polite">
          <button
            className="crown"
            onClick={() => setClicks((c) => c + 1)}
            ref={crown}
            aria-label={gift.recipient + '’s crown'}
          >
            <Sticker key={clicks} name="crown" className="w-20" />
          </button>
          <h2 className="dialog-title">{gift.recipient}</h2>
          <p className="script mt-2">{q.right}</p>
          <p lang="th" className="mt-2">
            <WithHeart text={q.answer} />
          </p>
          {clicks >= q.crownClicks && <p className="script mt-4 text-rose">{q.tease}</p>}
        </div>
      )}
    </Dialog>
  )
}

const pages = [1, 2, 3, 4, 5, 6, 8]
export function ChapterNavigation({
  page,
  visited,
  go,
}: {
  page: number
  visited: number[]
  go: (n: number) => void
}) {
  const [open, setOpen] = useState(false)
  const chapter = pages.indexOf(page === 7 ? 6 : page)
  return (
    <nav aria-label="Story chapters">
      <button
        className="chapter-trigger"
        aria-label={'Chapters, ' + gift.chapters[chapter]}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14" />
        </svg>
        <span className="chapter-current">
          0{chapter + 1}
          <span className="chapter-name"> · {gift.chapters[chapter]}</span>{' '}
          <span className="caret">⌄</span>
        </span>
        <span className="chapter-progress" aria-hidden="true">
          <i style={{ width: (visited.length / 8) * 100 + '%' }} />
        </span>
      </button>
      <div className="page-dots" aria-label={visited.length + ' of 8 pages explored'}>
        {pages.map((p, i) => (
          <button
            onClick={() => go(p)}
            key={p}
            title={gift.chapters[i]}
            aria-label={gift.chapters[i]}
            aria-current={chapter === i ? 'step' : undefined}
            className={visited.includes(p) ? 'seen' : ''}
          >
            {chapter === i ? <Spark /> : <i />}
          </button>
        ))}
      </div>
      {open && (
        <Dialog label="Story chapters" close={() => setOpen(false)}>
          <h2 className="dialog-title mb-2">Chapters</h2>
          {pages.map((p, i) => (
            <div key={p}>
              <button
                className="chapter-link"
                aria-current={chapter === i ? 'step' : undefined}
                onClick={() => {
                  setOpen(false)
                  go(p)
                }}
              >
                <small>0{i + 1}</small>
                {gift.chapters[i]}
                {visited.includes(p) && <Spark className="ml-auto w-3" />}
              </button>
              {p === 6 && (
                <button
                  className="subchapter"
                  onClick={() => {
                    setOpen(false)
                    go(7)
                  }}
                >
                  ↳ {gift.capsule.title}
                </button>
              )}
            </div>
          ))}
          <progress value={visited.length} max={8} className="mt-4 w-full" aria-label="Explored pages" />
        </Dialog>
      )}
    </nav>
  )
}

function SoundIcon({ muted = false }: { muted?: boolean }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 9H7L12 5V19L7 15H3Z" />
      <path d={muted ? 'M16 10l5 5m-5 0 5-5' : 'M16 9q3 3 0 6m3-9q6 6 0 12'} />
    </svg>
  )
}

export function MusicPlayer() {
  const cfg = gift.music
  const [playing, setPlaying] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(cfg.volume)
  const [failed, setFailed] = useState(false)
  const audio = useRef<HTMLAudioElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!expanded) return
    function outside(e: Event) {
      if (!box.current?.contains(e.target as Node)) setExpanded(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setExpanded(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [expanded])
  function play() {
    const a = audio.current!
    if (!a.paused) {
      a.pause()
      return
    }
    a.volume = volume
    setFailed(false)
    if (a.error) a.load()
    a.play().catch((err) => {
      if (err.name !== 'AbortError') {
        setFailed(true)
        setExpanded(true)
      }
    })
  }
  return (
    <div className="player" ref={box}>
      <audio
        ref={audio}
        preload="none"
        src={cfg.path}
        loop={cfg.loop}
        muted={muted}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false)
          setFailed(true)
        }}
      />
      <div className="music-trigger">
        <button
          className="play-btn flex items-center gap-2"
          aria-label={playing ? 'Pause music' : 'Play music'}
          onClick={play}
        >
          <span className={'record ' + (playing ? 'spinning' : '')} />
          <span>{playing ? (muted || volume === 0 ? 'Muted' : 'Music on') : 'Music off'}</span>
        </button>
        <button
          className="mixer"
          aria-label="Music settings"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          ref={toggle}
        >
          <svg
            viewBox="0 0 21 20"
            width="18"
            height="18"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M2 8v4m4-8v12m4-15v18m4-13v8m4-6v4" />
          </svg>
        </button>
      </div>
      {expanded && (
        <div className="player-sheet">
          <div className="font-semibold">{cfg.title}</div>
          {failed ? (
            <p role="status">{cfg.unavailable}</p>
          ) : (
            <div className="flex gap-2 items-center justify-center mt-1">
              <button aria-label={playing ? 'Pause' : 'Play'} onClick={play}>
                {playing ? 'Ⅱ' : '▶'}
              </button>
              <button aria-label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted(!muted)}>
                <SoundIcon muted={muted} />
              </button>
              <input
                className="volume"
                type="range"
                aria-label="Volume"
                min="0"
                max="1"
                step=".01"
                value={volume}
                onChange={(e) => {
                  const v = +e.target.value
                  setVolume(v)
                  audio.current!.volume = v
                  setMuted(false)
                }}
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
