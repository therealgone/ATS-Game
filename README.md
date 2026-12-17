# ATS Game Website

Mobile-first page for ATS Muperum Vizha: one card per game, each opening its Google Form.

## Change a registration link

Edit `lib/games.js` and set `form` for the game. An empty `form` shows "Opening soon".

## Local

```
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Deploy on Vercel

Push to GitHub, import in Vercel (Next.js is detected), deploy. No environment variables needed.
