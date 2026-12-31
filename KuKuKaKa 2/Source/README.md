# A Little New Year Surprise for Candy ♡

A handmade New Year 2027 story from Jake. It runs entirely in the browser. The app uses React, TypeScript, Vite, Tailwind CSS, Framer Motion, SVG and Canvas.

## Run locally

Use Node.js 22.12+ or 24 LTS with npm. Open a terminal in the directory containing `package.json`.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For a production check, run the following commands.

```sh
npm run build
npm run preview
```

The build type-checks the application and writes a static site to `dist/`. Serve the built files through an HTTP server at the domain root. Double-clicking the HTML file skips that server and can prevent modules from loading.

## Personalize the gift

Edit [src/data/config.ts](src/data/config.ts). Start with `recipient`, `sender` and `year`. The main greeting, quiz, envelopes and signature reuse those values. The rest of the file groups the copy and options by scene. Keep the seven chapter labels, four memories and six numbered notes in their current order to match the layout. Replace any of the text, including the reverse-side notes and the golden candy message.

- `theme` controls the main colors. The painted background and envelope have their own colors baked into the artwork.
- `art` points to the local illustrations and paper grain. The envelope animation assumes a centered seal and a landscape image with a 1.56 to 1 aspect ratio.
- `eggs` lets you edit or disable the secret candy, star, signature heart and quiz. The crown threshold is `eggs.quiz.crownClicks`.
- `letter.lines` contains one paragraph per entry. Keep the signature in `letter.signature`.
- `shop.notes` contains the eight messages. The collection draws without replacement, then offers a golden candy. After that, extra draws can repeat. Tap the collection count to reread what you found.

### Replace a memory illustration with a photo

1. Put an image you have permission to share in `public/images/`. A square WebP or JPEG around 1000 px wide works well. Remove private location metadata before publishing.
2. In the matching `album.memories` entry, change the `photo` and `alt` fields. For example, a file at `public/images/game-night.webp` uses these fields.

   ```ts
   photo: '/images/game-night.webp',
   alt: 'Two avatars playing a game together',
   ```

3. Check the square crop in the book and the expanded view. Leave `photo` empty to use the illustration. Missing or unreadable photos fall back to the corresponding painting in `public/images/memories.webp`. The four paintings depict objects, with no generated likenesses.

The year on each Polaroid is editable. The small number beside it is the memory order. No exact meeting dates are assumed.

### Change the music

The optional track is an original 40-second instrumental created with Sound for this gift. It is bundled at `public/audio/midnight.mp3`. Clicking the vinyl starts or pauses playback. The equalizer opens the song title, mute button and desktop volume slider. On an iPhone use the device volume buttons.

Replace the MP3 with audio you own or have permission to use, or put a different file under `public/audio/` and change `music.path` and `music.title`. Adjust `music.volume` between 0 and 1 and set `music.loop` as desired. To remove the player, set `music.enabled` to `false`. A failed audio load leaves every scene usable. No autoplay is requested.

## Deploy to Vercel

1. Run `npm run build` locally and verify the result with `npm run preview`.
2. Put the source in a Git repository you control. Include `package-lock.json`, `public` and `src`. The supplied ignore files exclude local tools and generated output.
3. Open [Vercel's new project screen](https://vercel.com/new), import the repository, and choose the folder containing `package.json` as the root.
4. Confirm the Vite preset, `npm run build` build command and `dist` output directory. No environment variables or rewrites are needed. Select **Deploy**. See [Vercel's Vite guide](https://vercel.com/docs/frameworks/frontend/vite).
5. Test the deployment on the recipient's device before sharing the link. Check the first tap, music, scrapbook, letter and final replay.

The site has no login. Anyone with access to the deployed site can read the letter, view assets and inspect all surprises. The page requests that search engines skip indexing. If access should be restricted, configure hosting access controls before sharing personal content. You can also keep it local.

## Interaction guide and checks for Jake

- Open the envelope or tap **Open your surprise**. The chapter menu appears after the opening. The wish chapter also contains the time capsule. The progress line covers the eight pages that follow the envelope.
- Tap each Polaroid to expand, then tap again to turn it over. Press Escape or use the close button to return.
- Flip all six notes to unlock the seventh. Try both the knob and the candy button, collect all eight messages, then claim the gold one.
- Open the addressed letter. Use **Show full letter** to skip the writing effect. With reduced motion enabled the complete letter appears immediately.
- Look for the tiny star in the night sky, candy in the album, heart next to the signature and question mark in the last footer. Try any quiz answer. Tap the crown five times.
- Check the two sealed envelopes after the letter, including **One last secret** on the final page. **Replay the surprise** clears discoveries and returns to the cover. Music stays under the listener's control.
- Use Tab, Shift+Tab, Enter, Space and Escape for keyboard navigation. The site honors the operating system's reduced-motion preference. The controls work by touch.

The app keeps discoveries in memory for the current visit. A reload starts a fresh story. There are no accounts, analytics, forms, tracking scripts or app data uploads. Fonts are served locally from Fontsource packages.

## Project map

| Path | Contents |
| --- | --- |
| `src/App.tsx` | Scene order, transitions and discovery state |
| `src/data/config.ts` | Personal content, media paths, theme and settings |
| `src/sections/` | Night scenes, scrapbook, candy shop and letters |
| `src/components/` | Envelopes, SVG stickers, stars, fireworks, dialogs, music and chapters |
| `src/styles/` | Layouts, paper treatments, breakpoints and animations |
| `public/` | Optimized illustrations, decorative SVGs and music |
| [ARTWORK.md](ARTWORK.md) | Artwork origins and generation prompts |
