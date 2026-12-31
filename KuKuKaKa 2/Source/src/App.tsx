import { useCallback, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { gift } from './data/config'
import { ChapterNavigation, MusicPlayer } from './components/Controls'
import { Celebration, Finale, MakeAWish, Opening } from './sections/Night'
import { LittleThings, Memories } from './sections/Scrapbook'
import { CandyShop } from './sections/CandyShop'
import { PersonalLetter, TimeCapsule } from './sections/Paper'

export default function App() {
  const [page, setPage] = useState(0)
  const [visited, setVisited] = useState<number[]>([])
  const [seen, setSeen] = useState<number[]>([])
  const [bag, setBag] = useState<number[]>([])
  const [read, setRead] = useState(false)
  const [wish, setWish] = useState(false)
  const reduced = useReducedMotion()
  const collect = useCallback((i: number) => setBag((b) => [...b, i]), [])
  const markRead = useCallback(() => setRead(true), [])
  function go(p: number) {
    if (p === 0) {
      setVisited([])
      setBag([])
      setSeen([])
      setRead(false)
      setWish(false)
    } else setVisited((v) => (v.includes(p) ? v : [...v, p]))
    setPage(p)
  }
  const next = () => go(page + 1)
  const focusPage = useCallback(
    (element: HTMLElement | null) => {
      if (element && page !== 0) element.focus({ preventScroll: true })
    },
    [page],
  )
  const scenes = [
    <Opening next={next} />,
    <Celebration next={next} />,
    <Memories next={next} />,
    <LittleThings next={next} seen={seen} discover={(i) => setSeen((s) => [...s, i])} />,
    <CandyShop next={next} bag={bag} collect={collect} />,
    <PersonalLetter next={next} read={read} markRead={markRead} />,
    <MakeAWish next={next} done={wish} finish={() => setWish(true)} />,
    <TimeCapsule next={next} />,
    <Finale replay={() => go(0)} />,
  ]
  const day = [2, 3, 4, 5, 7].includes(page)
  return (
    <div className={day ? 'light' : 'dark'}>
      <header className="tools">
        {page === 0 ? (
          <div className="mark">
            <img src={gift.art.mail} alt="" width="35" />
            {gift.opening.mark}
          </div>
        ) : (
          <ChapterNavigation page={page} go={go} visited={visited} />
        )}
        {gift.music.enabled && <MusicPlayer />}
      </header>
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.main
          key={page}
          tabIndex={-1}
          aria-label={
            page === 7 ? gift.capsule.title : gift.chapters[Math.min(6, Math.max(0, page - 1))]
          }
          ref={focusPage}
          initial={{ opacity: 0, y: reduced ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : -6 }}
          transition={{ duration: reduced ? 0.04 : 0.34, ease: 'easeInOut' }}
        >
          {scenes[page]}
        </motion.main>
      </AnimatePresence>
    </div>
  )
}
