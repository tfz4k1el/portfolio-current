# Hafiz Yoosuf — Portfolio

A modern, high-performance portfolio built with **React 19**, **Vite**, and **React Router 7**, featuring a light, typewriter-style collage layout with a dark mode toggle and WebM motion videos.

## Tech Stack
- **Framework:** React 19 + React Router 7
- **Bundler & Dev Server:** Vite
- **Styling:** CSS3, IBM Plex Mono & Instrument Serif typography, light and dark themes
- **Assets:** High-definition WebM motion videos and WebP UI mockups
- **Deployment:** Vercel with immutable edge caching

## Project Structure
```
portfolio/
├── public/                 # Static assets copied directly to build
│   └── assets/
│       ├── projects/motion # WebM motion videos
│       └── projects/ui     # High-res interface mockups
├── src/
│   ├── components/         # Site header/nav, looping video, stack icons
│   ├── data/
│   │   ├── projects.js     # Centralized project registry
│   │   └── site.js         # Resume/Phii links, socials, stack
│   ├── hooks/
│   │   └── useTypewriter.js # Typewriter effects (greeting, video captions)
│   ├── pages/
│   │   ├── Home.jsx        # Collage landing page with featured videos
│   │   ├── Projects.jsx    # Desktop-style scattered files with a viewer
│   │   └── Guestbook.jsx   # Interactive persistent guestbook
│   ├── App.jsx             # Client-side router configuration
│   ├── index.css           # Theme variables and layout rules
│   └── main.jsx            # React root mount
├── index.html              # Single page entry HTML
├── vite.config.js          # Vite configuration
└── vercel.json             # Edge caching & SPA routing
```

## Getting Started

### Development
Start the local Vite development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
Build for production:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```
