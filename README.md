# Dr. Baby — Birthday Quest

A frontend-only, romantic birthday advent & puzzle experience built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **canvas-confetti**. No backend, no database, and no API — all progress is saved locally in `localStorage`.

---

## Run Instructions

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

---

## Where to Replace Dummy Content

Almost everything you need to customize lives in **one file**: `src/content/config.js`.

1. **Recipient Name & Secret Phrase**
   - Edit `SITE_CONFIG.recipientName` (default `"Dr. Baby"`) and `SITE_CONFIG.secretPhrase` (default `"baby"`).
   - Update `SITE_CONFIG.gateIntroLines` (the 3-line cinematic intro after unlocking the Gate).

2. **Dates**
   - Edit `SITE_CONFIG.dates` (`year`, `month`, `startDay`, `endDay`, `birthdayDay`).

3. **Questions & 4-Digit Codes**
   - Edit `DAILY_QUESTIONS` in `src/content/config.js`.
   - Days **4, 9, and 13** are personal trivia placeholders — update their `question`, `options`, `correctIndex`, `hint`, and `explanation`.
   - Replace the dummy `code` values (`"1001"`–`"1017"`) and `SITE_CONFIG.scratchCardCode` (`"1018"`).

4. **Chest Code**
   - Update `SITE_CONFIG.chestCode` (default `"BABY29"`).

5. **Photos (Memories Collage & Match-Up)**
   - Place your real photos in `public/photos/` (e.g., `public/photos/01.jpg` ... `12.jpg`).
   - Update `MEMORIES_PHOTOS` in `src/content/config.js` so each `url` points to `'/photos/01.jpg'`, and customize each `caption` and `dateLabel`.

6. **Voice Notes (`.m4a` Audio Files)**
   - Place your recorded `.m4a` voice notes in `public/audio/` matching these filenames:
     - `wrong1.m4a` through `wrong6.m4a`
     - `correct1.m4a` through `correct6.m4a`
     - `welcome.m4a`, `cipherWrong.m4a`, `cipherSuccess.m4a`, `chestWrong.m4a`, `chestOpen.m4a`
   - Update the matching on-screen captions in `VOICE_CAPTIONS` inside `src/content/config.js`.
   - If any `.m4a` file is missing, the app automatically falls back to a soft synthesized WebAudio chime while still displaying the caption.

7. **Video, Gift Card & Love Letter**
   - Edit `BIRTHDAY_CONTENT` in `src/content/config.js`:
     - `videoReward`: set `videoUrl` (e.g., `'/video/birthday.mp4'` placed in `public/video/`) and `posterUrl`.
     - `giftCard`: replace `title`, `brand`, `code`, and `note`.
     - `letter`: replace `greeting`, `lines`, and `signOff`.
     - `teaser`: customize the closing `"To be continued..."` message.

---

## Testing with the Hidden Dev Panel

Tap the **Dr. Baby ♥** logo in the top-left of the Top Bar **5 times** to open the **Developer Panel** (for testing only):
- Set a fake "today" date or quick-jump between **Dec 11** and **Dec 30**.
- Mark all 17 puzzles solved or unlock the Scratch Card key (`#18`).
- Toggle Reduced Motion.
- Reset all progress back to the Gate screen.
