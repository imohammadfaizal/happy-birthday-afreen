# For You, My Love 💌

A little React gift site: 12 "open when…" moment cards, each with a photo and a
letter. Built with Vite + React.

## Run locally

```bash
cd gift-site
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Personalize

- **Text & titles:** edit `src/moments.js`.
- **Photos:** replace the `image` URLs in `src/moments.js`. To use your own
  photos, drop them in a `public/photos/` folder and reference them like
  `image: "/photos/us-1.jpg"`.

## Build for hosting

```bash
npm run build
```

The static site is output to `dist/`. Deploy that folder to any static host:

- **Netlify / Vercel:** drag-and-drop the `dist` folder, or connect the repo.
- **GitHub Pages:** push `dist` contents to a `gh-pages` branch (the app uses a
  relative base, so it works from a subpath).

Once it's live, copy the public URL — that's what the poster's QR code will
point to.
