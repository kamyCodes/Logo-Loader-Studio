# ⚡ Logo Loader Studio

> Transform any brand logo into high-performance, premium loading animations in seconds. Export direct to **React (TSX/JSX)**, **standalone SVGs**, **HTML/CSS**, or loopable **high-definition WebM clips**.

Built with a high-contrast, ultra-modern developer aesthetic, **Logo Loader Studio** is a client-side utility designed to bridge the gap between static brand assets and premium web loading states.

---

## ✨ Features

* **🎨 Zero-Configuration Presets:** 14 high-fidelity motion presets (Elastic Bounces, Holographic Sheens, Cyber Glitches, Radar Sweeps, and Liquid Horizon Wave fills) configured via hardware-accelerated CSS keyframes.
* **🌊 Interactive Fluid Waves:** Select the **Liquid Horizon** preset to overlay a beautiful rising liquid wave, custom-colored in real time to match your product's signature palette.
* **⚡ Color-Retention Contour Vectorizer:** Upload any flat JPEG or PNG logo to automatically remove backgrounds and trace edge loops. Unlike typical vectorizers, **Contour Tracer** retains the exact pixel colors of your original multi-colored assets path-by-path!
* **🎛️ Frame-Accurate Timeline Scrubbing:** Play, pause, or slide across a timeline scrub bar. Pauses render instantly using negative-delay CSS properties for high-performance timeline scrubbing.
* **📈 Easing Bezier Visualizer:** Select standard easing bounds or playful elastic pops and visually plot the cubic-bezier coordinates in real time.
* **🎥 Offline WebM Looping Capture:** capture frame-by-frame canvas serialization and record exactly one full timing cycle at 30 FPS for high-definition, perfect looping WebM exports.
* **📦 Clean Developer Exports:** Copy or download ready-to-run SVG scripts, HTML/CSS bundles, or React TSX/JSX loaders with fully parameterized CSS styling bounds.

---

## 🛠️ Tech Stack

* **Logic:** Vanilla ES6 Javascript
* **Styling:** Custom CSS3 variables & animations
* **Contour Tracing:** Moore-Neighbor contour tracing algorithm paired with linear distance decimation path simplification
* **Captures:** MediaRecorder API & Canvas capture streams
* **Backdrop:** Pure offline-first client-side architecture

---

## 🚀 Quick Start

1. Clone this repository to your local system:
   ```bash
   git clone https://github.com/your-username/logo-loader-studio.git
   ```
2. Navigate into the directory and open `index.html` in any web browser, or launch a simple local development server:
   ```bash
   npx http-server -c-1
   ```
3. Upload your brand logo (SVG/PNG/JPG), dial in the duration and advanced effects, and grab your production-ready animation code!
