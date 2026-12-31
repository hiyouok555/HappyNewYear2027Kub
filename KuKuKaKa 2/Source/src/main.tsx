import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import { gift } from './data/config'
import App from './App'
import './styles/globals.css'
import './styles/story.css'
import './styles/animations.css'

document.title = gift.title
const style = document.documentElement.style
for (const [name, color] of Object.entries(gift.theme)) style.setProperty('--' + name, color)
for (const [name, path] of Object.entries(gift.art))
  style.setProperty('--' + name, 'url("' + path + '")')

createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <App />
  </MotionConfig>,
)
