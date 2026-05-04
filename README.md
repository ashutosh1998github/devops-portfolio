# 🚀 DevOps Space Portfolio

A cinematic, space-themed DevOps portfolio built with **React + Vite + Three.js (React Three Fiber)**, featuring custom GLSL shaders, live infrastructure simulations, adaptive GPU rendering, and a built-in analytics & heatmap engine.

---

## ✨ Features

### 🌌 3D Space Engine
- **Custom GLSL shaders** — twinkling starfield, Perlin/simplex noise nebulae, planet glow with Fresnel rim
- **Adaptive rendering** — auto-detects GPU tier (high/medium/low), adjusts particle count, post-processing, and DPR
- **Bloom + Depth of Field** post-processing on high-tier GPUs via `@react-three/postprocessing`
- **Orbiting skill planets** that appear in the Skills section with label text

### 🪐 5 Interactive Sections (Scroll-Snap)
| Section | Label | Content |
|---------|-------|---------|
| ORBIT | Hero | Name, title, stats, CTAs |
| SYSTEMS | Skills | 8 skill cards with animated progress bars |
| MISSIONS | Experience | Alternating timeline with 3 roles |
| STATIONS | Projects | 4 live simulations (see below) |
| TERMINAL | Contact | Interactive CLI terminal |

### 🚀 Live Project Simulations
1. **AWS 3-Tier Architecture** — Animated ALB → EC2 → RDS traffic flow with live RPS counter
2. **CI/CD Pipeline** — Clickable pipeline runner: commit → build → test → docker → deploy with real-time log output
3. **Kubernetes HPA** — Pod grid with Scale Up / Scale Down controls and animated CPU load meter
4. **Datadog Monitoring** — 4 live sparkline charts (CPU, Memory, P95 Latency, Error Rate) with streaming alerts

### 📊 Analytics Engine
- **Session tracking** — session ID, user agent, viewport
- **Scroll depth** — records every 25% milestone
- **Click events** — position, target element
- **Mouse heatmap** — 500-point rolling buffer, canvas-rendered overlay
- Press **`H`** at any time to toggle the heatmap overlay
- All events stored in Zustand; plug in your backend via `fetch('/api/analytics', ...)` in `src/analytics/useAnalytics.js`

### 🖱️ Custom Cursor
Magnetic dot + lagging ring with `requestAnimationFrame` smooth follow.

### 💻 Terminal (Contact Section)
Fully interactive CLI. Available commands:
```
help            show projects     show skills
show experience contact           whoami
clear           heatmap
```

---

## 🏗️ Project Structure

```
src/
├── App.jsx                         # Root component, layout
├── index.css                       # Global CSS variables & keyframes
├── main.jsx                        # React entry point
│
├── store/
│   └── index.js                    # Zustand global state
│
├── hooks/
│   └── useGpuTier.js               # GPU detection + FPS monitoring
│
├── analytics/
│   └── useAnalytics.js             # Session, scroll, click, heatmap
│
├── shaders/                        # Raw GLSL
│   ├── starfield.vert.glsl         # Twinkling star points
│   ├── starfield.frag.glsl
│   ├── nebula.vert.glsl            # Full-screen noise nebulae
│   ├── nebula.frag.glsl            # Simplex FBM noise
│   ├── planet.vert.glsl            # Lit planet surfaces
│   ├── planet.frag.glsl            # Fresnel glow
│   └── warp.frag.glsl              # Chromatic aberration transition
│
├── scenes/                         # Three.js / R3F components
│   ├── SpaceScene.jsx              # Canvas, camera, post-processing
│   ├── Starfield.jsx               # Shader-based star system
│   ├── Nebula.jsx                  # Animated nebula meshes
│   └── SkillPlanets.jsx            # Orbiting planets with labels
│
├── components/
│   ├── ui/
│   │   ├── CustomCursor.jsx        # Magnetic cursor
│   │   ├── Nav.jsx                 # Top navigation bar
│   │   ├── ScrollDots.jsx          # Section indicator dots
│   │   ├── StatusBar.jsx           # Bottom HUD
│   │   └── HeatmapOverlay.jsx      # Canvas heatmap renderer
│   │
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   └── Contact.jsx
│   │
│   └── simulations/
│       ├── AWSSimulation.jsx
│       ├── CICDSimulation.jsx
│       ├── K8sSimulation.jsx
│       └── DatadogSimulation.jsx
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
unzip devops-portfolio.zip
cd devops-portfolio
npm install
npm run dev
```

Open **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

Output goes to `dist/` — deploy to Vercel, Netlify, or any static host.

---

## 🎨 Customisation Guide

### 1. Personal Info

**Hero** (`src/components/sections/Hero.jsx`)
```jsx
// Change name, title, stats
<h1>YOUR NAME</h1>
const STATS = [{ num: '3+', label: 'Years in Orbit' }, ...]
```

**Experience** (`src/components/sections/Experience.jsx`)
```js
const EXPERIENCES = [
  { year: '2023–PRESENT', role: 'DevOps Engineer', company: 'Your Company', ... }
]
```

**Skills** (`src/components/sections/Skills.jsx`)
```js
const SKILLS = [
  { icon: '☁️', name: 'AWS Cloud', level: 95, tags: ['EC2', 'Lambda'], color: 'var(--neon-orange)' },
]
```

**Contact** (`src/components/sections/Contact.jsx`)
```js
// Update email, LinkedIn, GitHub in the bottom links array
{ icon: '📧', label: 'your@email.com' }
// Update COMMANDS.contact with your real info
```

### 2. Colours

Edit CSS variables in `src/index.css`:
```css
:root {
  --neon-blue: #00d4ff;
  --neon-purple: #a855f7;
  --neon-green: #00ff88;
  --neon-orange: #ff6b35;
}
```

### 3. Planet Skills

In `src/scenes/SkillPlanets.jsx`, edit the `SKILLS` array:
```js
const SKILLS = [
  { name: 'AWS', color: '#FF9900', glow: '#FF6600', size: 0.7, orbit: 4.5, speed: 0.4 },
]
```

### 4. Connecting Analytics to a Backend

In `src/analytics/useAnalytics.js`, uncomment and configure:
```js
const track = useCallback((type, data = {}) => {
  recordEvent(type, data)
  // Uncomment to send to your backend:
  fetch('/api/analytics', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, data, session: sessionId })
  })
}, [recordEvent])
```

**Recommended backends:**
- [PostHog](https://posthog.com) — open source, self-hostable
- [Mixpanel](https://mixpanel.com) — replace fetch with `mixpanel.track(type, data)`
- Custom Node.js/Express + MongoDB/Supabase

### 5. Performance Tuning

GPU tiers control rendering fidelity in `src/scenes/SpaceScene.jsx`:

| Tier | Stars | Post-FX | DPR |
|------|-------|---------|-----|
| high | 3000 | Bloom + DoF | 1–2x |
| medium | 1500 | Bloom only | 1–1.5x |
| low | 600 | None | 1x |

Override manually in `src/hooks/useGpuTier.js` if needed.

---

## 🌐 Deployment

### Vercel (recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Drag & drop dist/ to Netlify dashboard
```

### Docker
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
RUN npm install && npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
```

---

## 🧠 Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| React Three Fiber over vanilla Three.js | Declarative, React lifecycle hooks, Suspense support |
| Zustand over Redux | Minimal boilerplate, perfect for this scale |
| GLSL via vite-plugin-glsl | Import `.glsl` files directly, hot-reloaded |
| Lazy-loaded simulations | Each sim only loads when its tab is selected |
| CSS scroll-snap | Hardware-accelerated smooth section transitions |
| Canvas heatmap (no lib) | Zero dependency, 500-point rolling buffer |

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `react` + `react-dom` | UI framework |
| `@react-three/fiber` | React renderer for Three.js |
| `@react-three/drei` | Drei helpers (Text, Stars, etc.) |
| `@react-three/postprocessing` | Bloom, Depth of Field |
| `three` | 3D engine |
| `framer-motion` | Section animations, card hover |
| `gsap` | Available for timeline animations |
| `zustand` | Global state management |
| `vite-plugin-glsl` | Import GLSL shader files |

---

## 🔑 Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `H` | Toggle heatmap overlay |
| `Enter` in terminal | Execute command |

---

## 📄 License

MIT — use freely for personal or commercial portfolios.
