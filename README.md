# Bethlehem — A Christmas Experience

A premium, responsive React experience about the Christmas story, reflection, and sharing hope.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## What's included

- Cinematic Bethlehem-inspired hero artwork made with CSS/SVG (no paid assets or image API)
- Four interactive story moments with Scripture references (King James Version)
- Daily verse section
- Private reflection saved in the browser's localStorage
- Interactive candle-lighting moment (visual interaction)
- Create and share a personal message of hope using Web Share API or clipboard fallback
- Responsive mobile navigation
- Motion transitions with Framer Motion
- Keyboard-accessible modal, Escape-to-close, visible focus states, and reduced-motion support
- No login, backend, tracking, ads, payment collection, or external API

## Notes

- The private reflection is stored only in the visitor's current browser/device. It is not uploaded.
- Sharing uses native browser share where available; otherwise it copies text to the clipboard.
- Optional chimes are synthesized locally with the Web Audio API after the visitor explicitly enables them; no audio files or external audio services are used.
- Fonts load from Google Fonts. System fallbacks are included.
