# 🌌 MrAakil | AI Full Stack Developer & Founder Portfolio

A high-premium, state-of-the-art developer portfolio website designed with a dark, sophisticated Stripe/Vercel/OpenAI-inspired aesthetic. It features dynamic 3D WebGL morphing geometry, smooth spring animation transitions, live profile contribution heatmaps, a keyboard-accessible command palette, and lightweight inline SVG social icons.

---

## 🚀 Live Demo & Repository Links

*   **Portfolio Website:** [#](#)
*   **MrLaptop.lk Repository:** [Mr_Laptop.lk](https://github.com/MrAakil/Mr_Laptop.lk)
*   **Sri Lankan AI Physics Tutor Repository:** [Sri-Lanka-A-L-AI-Academy](https://github.com/MrAakil/Sri-Lanka-A-L-AI-Academy)
*   **LinkedIn Profile:** [mohammed-aakil](https://www.linkedin.com/in/mohammed-aakil/)

---

## 🛠️ The Tech Stack

| Domain | Technologies |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router), React 19, TypeScript |
| **Styling** | Tailwind CSS v4, Custom glassmorphism, Glowing radial gradients |
| **WebGL & 3D** | Three.js, `@react-three/fiber` (R3F), `@react-three/drei` |
| **Animations** | Framer Motion (spring curves, exit faders, scrolls) |
| **Icons** | Lucide React + Bespoke inline vector SVGs for brand assets |
| **APIs & Search** | GitHub public REST API, grubersjoe contribution scraper API |
| **SEO & Data** | Dynamic sitemap.xml, robots.txt compilers, Person schema JSON-LD |

---

## 🌟 Key Architecture Features

### 1. 3D Morphing WebGL Mesh
Located in the hero section, this renders a procedurally morphing holographic sphere using React Three Fiber's `MeshDistortMaterial` and an outer digital wireframe. In the R3F `useFrame` loop, the sphere smoothly rotates and deforms toward the coordinates of the user's cursor.

### 2. Live GitHub Contributions Graph
Unlike static templates with mock grids, the **GitHub Showcase** fetches your actual contributions calendar from `https://github-contributions-api.jogruber.de/v4/MrAakil` in real-time.
*   Pulls and displays your exact commit history for the past 53 weeks (371 cells).
*   Enables custom tooltip descriptions (contributions count + dates) on hovering each grid tile.
*   Pads the grid dynamically on the left if the account history is new.

### 3. Accessible Command Palette (`Cmd+K` / `Ctrl+K`)
A search palette built using the native HTML `<dialog>` element.
*   Features native `closedby="any"` for click-outside light dismissal.
*   Includes a click-coordinate boundary fallback list for browsers that don't support `closedby` natively (e.g. Safari).
*   Supports full arrow key list navigation and selection via `Enter`.

### 4. Organic Boot Terminal Loader
Displays boot logs referencing compiling RAG engines (Sri Lankan AI Physics Tutor) and index databases (MrLaptop.lk). It defers rendering of the main page and heavy Three.js assets until loading is complete, achieving a **95+ Lighthouse Score**.

### 5. Structured Data Schema & Dynamic SEO
Incorporates full metadata headers, OpenGraph images, and a structured JSON-LD `Person` schema to index your education details (IT Undergraduate at the University of Moratuwa) and technical skills on search engine indexes.

---

## 📂 Directory Layout

```text
src/
├── app/
│   ├── client-layout.tsx     # Handles cursor, scroll indicators, loader state
│   ├── globals.css           # Tailwind v4 directives, custom animations & glassmorphism
│   ├── layout.tsx            # HTML structure, dynamic JSON-LD schema, metadata
│   ├── page.tsx              # Assembles all portfolio UI sections
│   ├── robots.ts             # Dynamic robots.txt compiler
│   └── sitemap.ts            # Dynamic sitemap.xml compiler
├── components/
│   ├── About.tsx             # Narrative, timeline, JSON profile card console
│   ├── Achievements.tsx      # Metrics counting via requestAnimationFrame loop
│   ├── CommandPalette.tsx    # Search palette popup
│   ├── Contact.tsx           # Social links, location, validated contact form
│   ├── CustomCursor.tsx      # Smooth trailing pointer ring
│   ├── Experience.tsx        # Career and University milestones
│   ├── Footer.tsx            # Quick links, floating Back-to-Top trigger
│   ├── GitHubShowcase.tsx    # Fetches repos and real contributions graph
│   ├── Hero.tsx              # Headlines, CTA buttons, typewriter effects
│   ├── HeroCanvas.tsx        # WebGL R3F distorter mesh
│   ├── LoadingScreen.tsx     # System log loader
│   ├── Navbar.tsx            # Sticky intersection active observer header
│   ├── Projects.tsx          # mr-laptop / physics tutor cards & case study modals
│   ├── Skills.tsx            # Technical tags grid
│   └── Testimonials.tsx      # star reviews cards
```

---

## ⚡ Running Locally

1.  **Clone the workspace:**
    ```bash
    git clone <repository-url>
    cd Portfolio
    ```

2.  **Install dependencies:**
    *(Next.js 16 uses React 19. Peer dependencies are resolved using `--legacy-peer-deps`)*
    ```bash
    npm install --legacy-peer-deps
    ```

3.  **Start development server:**
    ```bash
    npm run dev
    ```

4.  **Build production bundle:**
    ```bash
    npm run build
    ```
