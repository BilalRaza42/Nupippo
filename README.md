# NuPippo Website

React (JavaScript) + Vite website for the **NuPippo** toddler learning app by **NUBIT SOFTWARE (PVT) LTD.**

## Run it
```bash
npm install
npm run dev       # development
npm run build     # production build in /dist
npm run preview   # preview the build
```
Requires Node.js 18 or newer.

## Where to change things
| What | Where |
|---|---|
| Play Store link | `src/config.js` → `PLAY_STORE_URL` |
| Feedback API endpoint | `src/config.js` → `FEEDBACK_API_URL` (request logic in `src/api.js`) |
| Texts: tagline, features, about, contact email | `src/config.js` |
| App screenshots | put images in `src/assets/`, import them in `src/config.js`, set `src:` in `SCREENSHOTS` |
| Logo | replace `src/assets/logo.jpeg` and `public/favicon.jpeg` |
| Colors | CSS variables at the top of `src/index.css` |

## Pages
- `/` – Home (Hero, Features, About Us, Feedback) as one scrolling page
- `/get-app` – Google Play download page (Android only)

## Hosting
Uses client-side routing. `public/_redirects` (Netlify) and `vercel.json` (Vercel) are included so `/get-app` works when opened directly. Other hosts need a "redirect all to index.html" rule.
