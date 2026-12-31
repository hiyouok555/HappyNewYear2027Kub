import type { CSSProperties, ReactNode } from 'react'

export function Spark({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 40" className={className} style={style}>
      <path
        fill="currentColor"
        d="M16 0C18 15 18 17 32 20 19 22 18 25 16 40 14 25 13 22 0 20 13 18 14 15 16 0Z"
      />
    </svg>
  )
}

export function Moon() {
  return (
    <svg className="moon" aria-hidden="true" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="moonlight" x1="0" x2="1" y2=".8">
          <stop stopColor="#ffdda0" />
          <stop offset=".45" stopColor="#fff5cd" />
          <stop offset="1" stopColor="#ffe3b0" />
        </linearGradient>
      </defs>
      <path fill="url(#moonlight)" d="M69 8A51 51 0 1 0 110 83 46 46 0 0 1 69 8" />
      <path
        fill="#ffe9bb"
        d="M92 20Q92 35 105 35Q92 36 92 50Q91 36 79 35Q91 35 92 20M72 50Q72 58 79 58Q72 58 72 66Q72 58 65 58Q72 58 72 50"
      />
    </svg>
  )
}

export function Doodles() {
  return (
    <svg className="doodles" viewBox="0 0 640 320" fill="none" aria-hidden="true">
      <g stroke="#ffe4b7" strokeLinecap="round" strokeWidth="3">
        <path d="M86 72 72 57M78 90 52 81M74 109l-13 1M575 202l16-9M579 222l24-1M577 239l13 6" />
      </g>
      <g stroke="#ffc7db" strokeLinecap="round" strokeWidth="3.6" strokeLinejoin="round">
        <path d="M550 60C503 43 527 3 549 36 568 -5 594 34 550 60Z" transform="rotate(17 550 40)" />
        <path d="M61 253C30 224 57 206 64 234 93 209 97 239 61 253Z" transform="rotate(-27 69 237)" />
      </g>
      <path
        d="M16 203Q18 199 22 198M12 214l-6-1M577 64l6 5M584 52l13 2"
        stroke="#ffc7db"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g fill="#ffe1a1">
        <path d="M28 126Q29 155 52 156Q30 156 28 187Q26 156 4 156Q26 155 28 126M604 74Q606 100 625 100Q606 101 604 126Q603 101 583 100Q603 100 604 74M104 251Q104 267 117 267Q104 267 104 283Q103 267 91 267Q103 267 104 251M537 249Q537 271 553 271Q537 271 537 293Q536 271 520 271Q536 271 537 249" />
      </g>
    </svg>
  )
}

export function Arrow() {
  return (
    <svg
      className="scribble-arrow"
      viewBox="0 0 65 69"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 5Q43 2 50 27C56 57 23 39 39 27 60 11 54 58 12 61M22 46 10 61 30 66" />
    </svg>
  )
}

const art: Record<string, ReactNode> = {
  berry: (
    <>
      <path d="M48 28C70 15 85 28 81 48S58 88 49 88 15 57 17 39Q21 19 48 28Z" fill="#f27989" />
      <path
        d="M48 30Q32 11 23 18L37 31 24 39 46 36Q48 49 53 51L56 35 75 38Q72 30 61 28L72 15Q55 12 52 26L49 10 44 10Z"
        fill="#9cbb87"
      />
      <path stroke="#fff5bb" strokeWidth="4" d="M30 47v2m13 6v2m22-12v2m-8 13v2m-10 9v2" />
    </>
  ),
  cherries: (
    <>
      <path d="M26 61Q57 34 57 10Q71 35 68 61" stroke="#568253" strokeWidth="4" fill="none" />
      <path d="M55 16Q24 8 17 33 44 39 55 16Z" fill="#99ba78" />
      <path
        d="M28 56C3 44 1 87 26 87 52 87 55 47 28 56ZM68 54C44 43 42 89 68 89 93 89 99 45 68 54Z"
        fill="#e65477"
      />
      <path d="M16 67q2-6 6-5m35 6q3-7 7-6" stroke="#fff" strokeWidth="4" />
    </>
  ),
  candy: (
    <g transform="rotate(-24 50 50)">
      <path
        d="M34 40 8 26 10 37 5 45 10 54 6 70 34 59M68 40 94 26 91 37 97 45 90 54 94 70 68 59"
        fill="#e790b1"
      />
      <circle cx="50" cy="49" r="26" fill="#fff4c9" />
      <path
        d="M30 34Q48 33 58 71M45 24Q64 28 71 60M25 49Q38 51 42 72"
        stroke="#fb8295"
        strokeWidth="7"
        fill="none"
      />
    </g>
  ),
  star: (
    <>
      <path
        d="M49 8Q53 3 66 34L92 40Q97 43 74 63L76 90Q75 94 50 78Q22 94 21 87L26 61Q0 39 6 38L36 33Z"
        fill="#ffd581"
      />
      <path d="M25 44 40 41 48 25" stroke="#fff4d4" strokeWidth="5" fill="none" />
    </>
  ),
  heart: (
    <>
      <path d="M50 85C-31 33 30-8 50 33 82-10 124 40 50 85Z" fill="#f587a4" />
      <path d="M21 40Q21 28 32 29" stroke="#fff" strokeWidth="5" fill="none" />
    </>
  ),
  ribbon: (
    <>
      <path
        d="M45 46Q39 69 15 82L32 80 35 92Q52 70 51 46Q51 76 72 93L74 79 89 81Q63 58 59 43"
        fill="#ed8eab"
      />
      <path d="M52 44Q12-2 9 30L7 49Q10 70 50 48Q89 72 93 49L91 25Q84 1 52 44Z" fill="#f7acc3" />
      <path d="M22 35 44 46 24 48M75 33 56 46 80 47" fill="none" />
      <rect x="42" y="35" width="17" height="20" rx="6" fill="#f68ca8" />
    </>
  ),
  milk: (
    <>
      <path d="M26 15H66L78 34V89H17V33Z" fill="#fff1d9" />
      <path d="M17 34H78L66 16H26ZM17 75H78V89H17Z" fill="#f9a9be" />
      <path d="M63 34V89L78 87V34L66 16Z" fill="#f9c2d0" />
      <path d="M21 12H66V20H21Z" fill="#e98299" />
      <g transform="translate(17 33) scale(.45)">
        <Sticker name="berry" />
      </g>
    </>
  ),
  flower: (
    <>
      <path
        stroke="#7f925b"
        fill="#abc082"
        d="M44 38Q60 54 58 93L58 78Q24 74 29 53Q55 59 58 76 62 56 80 50Q83 75 58 78"
      />
      <path
        fill="#f7aac3"
        d="M35 22C22-8 66-1 51 23 87 4 78 56 54 37 70 68 24 67 35 38 9 61 1 11 35 22Z"
      />
      <circle cx="44" cy="31" r="9" fill="#ffcf74" />
    </>
  ),
  crown: (
    <>
      <path fill="#ffda74" d="M21 75 9 25 33 46 49 14 66 46 92 23 80 74Z" />
      <rect x="19" y="70" width="64" height="12" rx="5" fill="#ffb856" />
      <circle fill="#ee80a4" cx="50" cy="54" r="7" />
    </>
  ),
}
export function Sticker({ name, className = '' }: { name: string; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={'sticker ' + className}
      stroke="#91465d"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {art[name]}
    </svg>
  )
}
