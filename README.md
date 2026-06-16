# ACL Recovery Tracker — PWA

Personal recovery protocol that runs as an installable app on your phone. Free hosting, no domain, no signup.

---

## Deploy in 60 seconds (Netlify Drop)

1. Open https://app.netlify.com/drop in any browser.
2. Drag this entire folder (the one containing `index.html`, `manifest.json`, etc.) onto the page.
3. Wait ~10 seconds. You get a URL like `https://random-words-12345.netlify.app`.
4. Open that URL on your phone.
5. **iPhone**: tap the Share button → "Add to Home Screen". 
   **Android**: tap the menu (⋮) → "Install app" or "Add to Home Screen".
6. Done. Tap the icon — it opens fullscreen, no browser chrome, like a native app.

Optional: claim the site to keep it permanently. Free Netlify account, takes one click. Without claiming, the site lives ~24h. Claiming = forever.

You can also rename the URL after claiming (Site settings → Change site name) to something like `joeys-acl.netlify.app`.

---

## Other free hosts (if Netlify is blocked or you'd rather something else)

All of these give a free subdomain with HTTPS, which is required for PWA install.

- **Cloudflare Pages** — `cloudflare.com/products/pages`. Drag-and-drop or GitHub connect.
- **GitHub Pages** — push the folder to a repo, Settings → Pages → enable. Free.
- **Vercel** — `vercel.com`. Same drag-and-drop deploy path as Netlify.

---

## How your data is stored

All data is saved in your phone's **localStorage** for that URL. It persists across sessions, app restarts, and phone reboots.

**Important caveats:**

- **One device per copy** — data does not sync between devices. If you install on iPhone and iPad, they keep separate progress.
- **Clearing browser data wipes it** — if you "Clear History and Website Data" in Safari/Chrome, your tracker resets.
- **iOS purges Home Screen apps after ~30 days of disuse** — open it at least once a month.
- **Back up monthly.** Use Settings → Export JSON to save a backup file. Settings → Import to restore.

---

## Updating the app

If you redeploy a new `index.html`, refresh the app twice on your phone (the first refresh fetches the new version, the second loads it). The service worker uses cache-first to keep things fast.

To force a clean update: long-press the app icon → delete → reinstall from the URL. Your localStorage survives this on iOS as long as you reinstall from the same domain. **Export your JSON first, just in case.**

---

## Files in this folder

- `index.html` — the entire app (React + JSX compiled in browser, custom SVG charts, no external dependencies beyond CDN React/Babel)
- `manifest.json` — PWA manifest (name, icons, theme color)
- `sw.js` — service worker (offline caching)
- `icons/` — app icons in all needed sizes

Self-contained. Everything you need to run is in this folder.
