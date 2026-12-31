import { gift } from '../data/config'
import { Sticker } from './Art'
import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export function useEnvelope(onOpened: () => void, cinematic = false) {
  const [opening, setOpening] = useState(false)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!opening) return
    const timer = setTimeout(onOpened, reduced ? 90 : cinematic ? 2770 : 1840)
    return () => clearTimeout(timer)
  }, [opening, cinematic, reduced, onOpened])
  return { opening, open: () => setOpening(true) }
}

export function Envelope({ kind = 'pink' }: { kind?: 'pink' | 'addressed' | 'star' }) {
  return (
    <span aria-hidden="true" className={'envelope ' + kind}>
      <span className="lining" />
      <span className="folded-paper">
        <span>{gift.letter.to}</span>
      </span>
      <span className="pocket" />
      <span className="flap">
        <span />
      </span>
      <span className="seal half-left" />
      <span className="seal half-right" />
      {kind === 'star' && (
        <span className="star-seal">
          <Sticker name="star" className="w-full" />
        </span>
      )}
      {kind === 'addressed' && (
        <span className="address">
          <span>{gift.letter.to}</span>
          <small>{gift.letter.from}</small>
        </span>
      )}
    </span>
  )
}
