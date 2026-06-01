/**
 * presets.js
 * Contains the registry of beautiful animation presets, their CSS keyframes,
 * and setup/cleanup functions for complex animations (like liquid waves and holographic sheens).
 */

window.presetsRegistry = {
  'pulse': {
    name: 'Pulse / Breathe',
    className: 'anim-pulse',
    description: 'Smooth scale and opacity transition',
    requiresSvg: false,
    keyframes: `@keyframes logo-pulse {
  0%, 100% {
    transform: scale(var(--logo-scale)) rotate(var(--logo-rotate));
    opacity: 1;
  }
  50% {
    transform: scale(calc(var(--logo-scale) * 0.85)) rotate(var(--logo-rotate));
    opacity: 0.45;
  }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'glow': {
    name: 'Neon Breathing',
    className: 'anim-glow',
    description: 'Luminous expanding glow aura',
    requiresSvg: false,
    keyframes: `@keyframes logo-glow {
  0%, 100% {
    filter: blur(var(--logo-blur)) drop-shadow(0 0 2px var(--logo-glow-color));
  }
  50% {
    filter: blur(var(--logo-blur)) drop-shadow(0 0 calc(var(--logo-glow-strength) * 2.5 + 8px) var(--logo-glow-color));
  }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  '3d-flip': {
    name: '3D Dimensional Flip',
    className: 'anim-3d-flip',
    description: 'Spatial perspective rotation',
    requiresSvg: false,
    keyframes: `@keyframes logo-3d-flip {
  0% {
    transform: scale(var(--logo-scale)) rotateY(0deg) rotateX(0deg);
  }
  50% {
    transform: scale(var(--logo-scale)) rotateY(180deg) rotateX(0deg);
  }
  100% {
    transform: scale(var(--logo-scale)) rotateY(180deg) rotateX(180deg);
  }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'line-draw': {
    name: 'Line Drawing (SVG)',
    className: 'anim-line-draw',
    description: 'Dynamically draws the outlines of paths sequentially',
    requiresSvg: true,
    keyframes: `@keyframes logo-line-draw {
  0% {
    stroke-dashoffset: var(--stroke-length, 1000);
    fill-opacity: 0;
  }
  50% {
    stroke-dashoffset: 0;
    fill-opacity: 0;
  }
  80%, 100% {
    stroke-dashoffset: 0;
    fill-opacity: 1;
  }
}`,
    setup: (logoRenderer) => {
      const paths = logoRenderer.querySelectorAll('path, polygon, rect, circle, ellipse, line, polyline');
      let maxLength = 0;
      
      paths.forEach((path) => {
        try {
          const length = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 800;
          path.style.setProperty('--stroke-length', length);
          if (length > maxLength) maxLength = length;
        } catch (e) {
          path.style.setProperty('--stroke-length', '800');
        }
      });
      
      logoRenderer.style.setProperty('--stroke-length', maxLength || '800');
    },
    cleanup: (logoRenderer) => {
      const paths = logoRenderer.querySelectorAll('path, polygon, rect, circle, ellipse, line, polyline');
      paths.forEach((path) => {
        path.style.removeProperty('--stroke-length');
      });
      logoRenderer.style.removeProperty('--stroke-length');
    }
  },

  'elastic-bounce': {
    name: 'Elastic Bounce',
    className: 'anim-elastic-bounce',
    description: 'Playful stretching and gravity drop',
    requiresSvg: false,
    keyframes: `@keyframes logo-elastic-bounce {
  0%, 100% {
    transform: scale(var(--logo-scale), var(--logo-scale)) translateY(0);
  }
  30% {
    transform: scale(calc(var(--logo-scale) * 1.15), calc(var(--logo-scale) * 0.85)) translateY(0);
  }
  40% {
    transform: scale(calc(var(--logo-scale) * 0.9), calc(var(--logo-scale) * 1.1)) translateY(-15px);
  }
  50% {
    transform: scale(calc(var(--logo-scale) * 1.05), calc(var(--logo-scale) * 0.95)) translateY(0);
  }
  65% {
    transform: scale(calc(var(--logo-scale) * 0.98), calc(var(--logo-scale) * 1.02)) translateY(-4px);
  }
  75% {
    transform: scale(var(--logo-scale), var(--logo-scale)) translateY(0);
  }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'glitch': {
    name: 'Cyber Glitch',
    className: 'anim-glitch',
    description: 'RGB displacement split effect',
    requiresSvg: false,
    keyframes: `@keyframes logo-glitch {
  0% {
    clip-path: inset(40% 0 61% 0);
    transform: skew(0.3deg);
  }
  20% {
    clip-path: inset(92% 0 1% 0);
    transform: skew(-0.5deg);
  }
  40% {
    clip-path: inset(15% 0 80% 0);
    transform: skew(0.8deg);
  }
  60% {
    clip-path: inset(80% 0 5% 0);
    transform: skew(-0.3deg);
  }
  80% {
    clip-path: inset(3% 0 92% 0);
    transform: skew(0.5deg);
  }
  100% {
    clip-path: inset(40% 0 61% 0);
    transform: skew(0deg);
  }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'liquid': {
    name: 'Liquid Horizon',
    className: 'anim-liquid',
    description: 'A beautiful liquid wave that rises to fill the logo',
    requiresSvg: false,
    keyframes: `@keyframes wave-rise {
  0% { top: 100%; }
  100% { top: -20%; }
}
@keyframes spin-wave {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}`,
    setup: (logoRenderer) => {
      let maskUrl = '';
      const svgEl = logoRenderer.querySelector('svg');
      const imgEl = logoRenderer.querySelector('img');

      if (svgEl) {
        const svgString = new XMLSerializer().serializeToString(svgEl);
        maskUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(svgString)}")`;
      } else if (imgEl) {
        maskUrl = `url("${imgEl.src}")`;
      }

      if (!maskUrl) return;

      const waveContainer = document.createElement('div');
      waveContainer.id = 'liquidWaveContainer';
      waveContainer.className = 'liquid-wave-container';
      waveContainer.style.maskImage = maskUrl;
      waveContainer.style.webkitMaskImage = maskUrl;

      const wave = document.createElement('div');
      wave.className = 'liquid-wave';
      waveContainer.appendChild(wave);

      logoRenderer.appendChild(waveContainer);
      
      if (svgEl) svgEl.style.opacity = '0.15';
      if (imgEl) imgEl.style.opacity = '0.15';
    },
    cleanup: (logoRenderer) => {
      const waveContainer = document.getElementById('liquidWaveContainer');
      if (waveContainer) waveContainer.remove();
      
      const svgEl = logoRenderer.querySelector('svg');
      const imgEl = logoRenderer.querySelector('img');
      if (svgEl) svgEl.style.removeProperty('opacity');
      if (imgEl) imgEl.style.removeProperty('opacity');
    }
  },

  'double-eclipse': {
    name: 'Cosmic Eclipse',
    className: 'anim-double-eclipse',
    description: 'Sleek, glowing planet-ring cosmic orbit',
    requiresSvg: false,
    keyframes: `@keyframes eclipse-spin-left {
  0% { transform: rotate(0deg) scale(1); opacity: 0.3; }
  50% { transform: rotate(180deg) scale(1.1); opacity: 0.85; }
  100% { transform: rotate(360deg) scale(1); opacity: 0.3; }
}
@keyframes eclipse-spin-right {
  0% { transform: rotate(360deg) scale(1.05); opacity: 0.8; }
  50% { transform: rotate(180deg) scale(0.95); opacity: 0.4; }
  100% { transform: rotate(0deg) scale(1.05); opacity: 0.8; }
}`,
    setup: (logoRenderer) => {
      const r1 = document.createElement('div');
      r1.className = 'eclipse-ring ring-1';
      const r2 = document.createElement('div');
      r2.className = 'eclipse-ring ring-2';

      logoRenderer.appendChild(r1);
      logoRenderer.appendChild(r2);
    },
    cleanup: (logoRenderer) => {
      const rings = logoRenderer.querySelectorAll('.eclipse-ring');
      rings.forEach(r => r.remove());
    }
  },

  'seismic-ripple': {
    name: 'Seismic Ripple',
    className: 'anim-seismic-ripple',
    description: 'Double heartbeat heartbeat scale with expanding rings',
    requiresSvg: false,
    keyframes: `@keyframes seismic-beat {
  0%, 100% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)); }
  12% { transform: scale(calc(var(--logo-scale) * 1.15)) rotate(var(--logo-rotate)); }
  24% { transform: scale(calc(var(--logo-scale) * 1.02)) rotate(var(--logo-rotate)); }
  36% { transform: scale(calc(var(--logo-scale) * 1.12)) rotate(var(--logo-rotate)); }
  60% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)); }
}
@keyframes seismic-wave {
  0% { transform: scale(0.7); opacity: 0.8; }
  100% { transform: scale(2.3); opacity: 0; }
}`,
    setup: (logoRenderer) => {
      for (let i = 1; i <= 3; i++) {
        const ring = document.createElement('div');
        ring.className = `seismic-ring ring-${i}`;
        logoRenderer.appendChild(ring);
      }
    },
    cleanup: (logoRenderer) => {
      const rings = logoRenderer.querySelectorAll('.seismic-ring');
      rings.forEach(r => r.remove());
    }
  },

  'radar-scan': {
    name: 'Radar Scan',
    className: 'anim-radar-scan',
    description: 'Futuristic glowing scanning laser sweeps',
    requiresSvg: false,
    keyframes: `@keyframes radar-sweep {
  0% { top: -10%; opacity: 0; }
  10%, 90% { opacity: 1; }
  100% { top: 110%; opacity: 0; }
}
@keyframes radar-logo-glow {
  0%, 100% {
    filter: blur(var(--logo-blur)) drop-shadow(0 0 2px var(--logo-glow-color));
    opacity: 0.85;
  }
  50% {
    filter: blur(var(--logo-blur)) drop-shadow(0 0 calc(var(--logo-glow-strength) * 2 + 12px) var(--logo-glow-color));
    opacity: 1;
  }
}`,
    setup: (logoRenderer) => {
      const sweep = document.createElement('div');
      sweep.className = 'radar-sweep-line';
      logoRenderer.appendChild(sweep);
    },
    cleanup: (logoRenderer) => {
      const sweep = logoRenderer.querySelector('.radar-sweep-line');
      if (sweep) sweep.remove();
    }
  },

  'holo-sheen': {
    name: 'Holographic Sheen',
    className: 'anim-holo-sheen',
    description: 'A glowing light sheen sweeps continuously across logo',
    requiresSvg: false,
    keyframes: `@keyframes holo-sweep {
  0% { left: -150%; }
  100% { left: 150%; }
}`,
    setup: (logoRenderer) => {
      let maskUrl = '';
      const svgEl = logoRenderer.querySelector('svg');
      const imgEl = logoRenderer.querySelector('img');

      if (svgEl) {
        const svgString = new XMLSerializer().serializeToString(svgEl);
        maskUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(svgString)}")`;
      } else if (imgEl) {
        maskUrl = `url("${imgEl.src}")`;
      }

      if (!maskUrl) return;

      const sheenContainer = document.createElement('div');
      sheenContainer.id = 'holoSheenContainer';
      sheenContainer.className = 'holo-sheen-container';
      sheenContainer.style.maskImage = maskUrl;
      sheenContainer.style.webkitMaskImage = maskUrl;

      const sheen = document.createElement('div');
      sheen.className = 'holo-sheen';
      sheenContainer.appendChild(sheen);

      logoRenderer.appendChild(sheenContainer);
    },
    cleanup: (logoRenderer) => {
      const sheenContainer = document.getElementById('holoSheenContainer');
      if (sheenContainer) sheenContainer.remove();
    }
  },

  'ink-reveal': {
    name: 'Ink Reveal Mask',
    className: 'anim-ink-reveal',
    description: 'Radial clip spreading reveal expanding from center',
    requiresSvg: false,
    keyframes: `@keyframes ink-spread {
  0% { clip-path: circle(0% at 50% 50%); -webkit-clip-path: circle(0% at 50% 50%); }
  100% { clip-path: circle(120% at 50% 50%); -webkit-clip-path: circle(120% at 50% 50%); }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'gravity-settle': {
    name: 'Gravity Settle',
    className: 'anim-gravity-settle',
    description: 'Logo drops, overshoots ground, and dampens to rest',
    requiresSvg: false,
    keyframes: `@keyframes gravity-settle {
  0% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(-220px); opacity: 0; }
  35% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(0); opacity: 1; }
  50% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(-40px); }
  65% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(0); }
  78% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(-15px); }
  90% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(0); }
  100% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(0); }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'pendulum-swing': {
    name: 'Pendulum Swing',
    className: 'anim-pendulum-swing',
    description: 'Heavy gravity arc swaying loop from top center origin',
    requiresSvg: false,
    keyframes: `@keyframes pendulum-swing {
  0%, 100% { transform: scale(var(--logo-scale)) rotate(-15deg); }
  50% { transform: scale(var(--logo-scale)) rotate(15deg); }
}`,
    setup: (logoRenderer) => {
      logoRenderer.style.transformOrigin = 'top center';
    },
    cleanup: (logoRenderer) => {
      logoRenderer.style.removeProperty('transform-origin');
    }
  },

  'vortex-spin': {
    name: 'Vortex Spin',
    className: 'anim-vortex-spin',
    description: 'Rapid swirl rotation with contracting scale',
    requiresSvg: false,
    keyframes: `@keyframes vortex-spin {
  0% { transform: scale(0) rotate(0deg); opacity: 0; }
  15% { transform: scale(var(--logo-scale)) rotate(180deg); opacity: 1; }
  45% { transform: scale(calc(var(--logo-scale) * 1.15)) rotate(540deg); }
  75% { transform: scale(calc(var(--logo-scale) * 0.9)) rotate(900deg); }
  100% { transform: scale(var(--logo-scale)) rotate(1080deg); opacity: 1; }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'heartbeat-ekg': {
    name: 'Heartbeat EKG',
    className: 'anim-heartbeat-ekg',
    description: 'Sharp double-scale pulse simulating EKG beats',
    requiresSvg: false,
    keyframes: `@keyframes heartbeat-ekg {
  0%, 100% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)); }
  14% { transform: scale(calc(var(--logo-scale) * 1.3)) rotate(var(--logo-rotate)); }
  21% { transform: scale(calc(var(--logo-scale) * 0.85)) rotate(var(--logo-rotate)); }
  28% { transform: scale(calc(var(--logo-scale) * 1.45)) rotate(var(--logo-rotate)); }
  38% { transform: scale(calc(var(--logo-scale) * 0.95)) rotate(var(--logo-rotate)); }
  48% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)); }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'neon-flicker': {
    name: 'Neon Flicker',
    className: 'anim-neon-flicker',
    description: 'Electric shutter flicker mimicking a live retro sign',
    requiresSvg: false,
    keyframes: `@keyframes neon-flicker {
  0%, 19%, 21%, 23%, 25%, 39%, 41%, 89%, 100% {
    filter: blur(var(--logo-blur)) drop-shadow(0 0 calc(var(--logo-glow-strength) + 4px) var(--logo-glow-color));
    opacity: 1;
  }
  20%, 24%, 40%, 88% {
    filter: blur(var(--logo-blur)) drop-shadow(0 0 2px var(--logo-glow-color));
    opacity: 0.25;
  }
  22% {
    filter: none;
    opacity: 0.05;
  }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'matrix-rain': {
    name: 'Matrix Digital Rain',
    className: 'anim-matrix-rain',
    description: 'Digital falling binary rain pattern sheath',
    requiresSvg: false,
    keyframes: `@keyframes matrix-sweep {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100%); }
}`,
    setup: (logoRenderer) => {
      let maskUrl = '';
      const svgEl = logoRenderer.querySelector('svg');
      const imgEl = logoRenderer.querySelector('img');
      if (svgEl) {
        const svgString = new XMLSerializer().serializeToString(svgEl);
        maskUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(svgString)}")`;
      } else if (imgEl) {
        maskUrl = `url("${imgEl.src}")`;
      }
      if (!maskUrl) return;

      const cont = document.createElement('div');
      cont.id = 'matrixRainContainer';
      cont.className = 'matrix-rain-container';
      cont.style.maskImage = maskUrl;
      cont.style.webkitMaskImage = maskUrl;

      for (let i = 0; i < 4; i++) {
        const layer = document.createElement('div');
        layer.className = `matrix-rain-layer layer-${i}`;
        cont.appendChild(layer);
      }
      logoRenderer.appendChild(cont);
      if (svgEl) svgEl.style.opacity = '0.2';
      if (imgEl) imgEl.style.opacity = '0.2';
    },
    cleanup: (logoRenderer) => {
      const c = document.getElementById('matrixRainContainer');
      if (c) c.remove();
      const svgEl = logoRenderer.querySelector('svg');
      const imgEl = logoRenderer.querySelector('img');
      if (svgEl) svgEl.style.removeProperty('opacity');
      if (imgEl) imgEl.style.removeProperty('opacity');
    }
  },

  'crossing-orbits': {
    name: 'Crossing Orbits',
    className: 'anim-crossing-orbits',
    description: 'Dual diagonal circular orbit rings',
    requiresSvg: false,
    keyframes: `@keyframes orbit-cross-1 {
  0% { transform: rotate3d(1, 1, 0, 0deg); }
  100% { transform: rotate3d(1, 1, 0, 360deg); }
}
@keyframes orbit-cross-2 {
  0% { transform: rotate3d(-1, 1, 0, 360deg); }
  100% { transform: rotate3d(-1, 1, 0, 0deg); }
}`,
    setup: (logoRenderer) => {
      const o1 = document.createElement('div');
      o1.className = 'orbit-ring orbit-cross-1';
      const o2 = document.createElement('div');
      o2.className = 'orbit-ring orbit-cross-2';
      const dot1 = document.createElement('div');
      dot1.className = 'orbit-dot dot-1';
      o1.appendChild(dot1);
      const dot2 = document.createElement('div');
      dot2.className = 'orbit-dot dot-2';
      o2.appendChild(dot2);
      logoRenderer.appendChild(o1);
      logoRenderer.appendChild(o2);
    },
    cleanup: (logoRenderer) => {
      const rings = logoRenderer.querySelectorAll('.orbit-ring');
      rings.forEach(r => r.remove());
    }
  },

  'spin-reveal': {
    name: 'Centrifugal Spin',
    className: 'anim-spin-reveal',
    description: 'High-speed angular entrance settling with heavy inertia',
    requiresSvg: false,
    keyframes: `@keyframes spin-reveal {
  0% { transform: scale(0.1) rotate(-720deg); opacity: 0; }
  50% { transform: scale(calc(var(--logo-scale) * 1.12)) rotate(90deg); opacity: 1; }
  70% { transform: scale(calc(var(--logo-scale) * 0.95)) rotate(-20deg); }
  85% { transform: scale(calc(var(--logo-scale) * 1.03)) rotate(8deg); }
  100% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)); opacity: 1; }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'jello-wobble': {
    name: 'Jello Wobble',
    className: 'anim-jello-wobble',
    description: 'Playful squashing and dynamic skewing loops',
    requiresSvg: false,
    keyframes: `@keyframes jello-wobble {
  0%, 100% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) skew(0deg, 0deg); }
  15% { transform: scale(calc(var(--logo-scale) * 1.15), calc(var(--logo-scale) * 0.85)) rotate(var(--logo-rotate)) skew(-5deg, -5deg); }
  33% { transform: scale(calc(var(--logo-scale) * 0.85), calc(var(--logo-scale) * 1.15)) rotate(var(--logo-rotate)) skew(4deg, 4deg); }
  49% { transform: scale(calc(var(--logo-scale) * 1.08), calc(var(--logo-scale) * 0.92)) rotate(var(--logo-rotate)) skew(-3deg, -3deg); }
  65% { transform: scale(calc(var(--logo-scale) * 0.95), calc(var(--logo-scale) * 1.05)) rotate(var(--logo-rotate)) skew(2deg, 2deg); }
  80% { transform: scale(calc(var(--logo-scale) * 1.02), calc(var(--logo-scale) * 0.98)) rotate(var(--logo-rotate)) skew(-1deg, -1deg); }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'ripple-cascade': {
    name: 'Ripple Cascade',
    className: 'anim-ripple-cascade',
    description: 'Continuous successive ring waves expanding outwards',
    requiresSvg: false,
    keyframes: `@keyframes ripple-cascade-wave {
  0% { transform: scale(0.6); opacity: 0; }
  10% { opacity: 0.9; }
  100% { transform: scale(2.5); opacity: 0; }
}`,
    setup: (logoRenderer) => {
      for (let i = 1; i <= 4; i++) {
        const ring = document.createElement('div');
        ring.className = `ripple-cascade-ring ring-${i}`;
        logoRenderer.appendChild(ring);
      }
    },
    cleanup: (logoRenderer) => {
      const rings = logoRenderer.querySelectorAll('.ripple-cascade-ring');
      rings.forEach(r => r.remove());
    }
  },

  'magnetic-attract': {
    name: 'Magnetic Attraction',
    className: 'anim-magnetic-attract',
    description: 'High-frequency vibration tremor snapping into position',
    requiresSvg: false,
    keyframes: `@keyframes magnetic-tremor {
  0%, 100% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translate(0, 0); }
  10% { transform: scale(calc(var(--logo-scale) * 0.95)) rotate(calc(var(--logo-rotate) + 1deg)) translate(-3px, 2px); }
  20% { transform: scale(calc(var(--logo-scale) * 0.98)) rotate(calc(var(--logo-rotate) - 2deg)) translate(3px, -2px); }
  30% { transform: scale(calc(var(--logo-scale) * 0.92)) rotate(calc(var(--logo-rotate) + 2deg)) translate(-2px, -3px); }
  40% { transform: scale(calc(var(--logo-scale) * 1.05)) rotate(calc(var(--logo-rotate) - 1deg)) translate(3px, 3px); }
  48% { transform: scale(calc(var(--logo-scale) * 0.88)) rotate(calc(var(--logo-rotate) + 1deg)) translate(-4px, -1px); }
  55% { transform: scale(calc(var(--logo-scale) * 1.2)) rotate(0deg) translate(0, 0); }
  68% { transform: scale(calc(var(--logo-scale) * 0.96)) rotate(0deg); }
  80% { transform: scale(calc(var(--logo-scale) * 1.02)) rotate(0deg); }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'aurora-flow': {
    name: 'Aurora Borealis Flow',
    className: 'anim-aurora-flow',
    description: 'Flowing chromatic fluid backdrop gradient aura',
    requiresSvg: false,
    keyframes: `@keyframes aurora-spin {
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(180deg) scale(1.4); }
  100% { transform: rotate(360deg) scale(1); }
}`,
    setup: (logoRenderer) => {
      const glowEl = document.createElement('div');
      glowEl.className = 'aurora-backdrop-glow';
      logoRenderer.appendChild(glowEl);
    },
    cleanup: (logoRenderer) => {
      const glowEl = logoRenderer.querySelector('.aurora-backdrop-glow');
      if (glowEl) glowEl.remove();
    }
  },

  'kaleidoscope': {
    name: 'Kaleidoscope Mirror',
    className: 'anim-kaleidoscope',
    description: 'Mirrored satellite elements rotating in concentric orbits',
    requiresSvg: false,
    keyframes: `@keyframes kaleidoscope-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes kaleidoscope-item-pulse {
  0%, 100% { transform: scale(0.65); opacity: 0.3; }
  50% { transform: scale(0.85); opacity: 0.75; }
}`,
    setup: (logoRenderer) => {
      const kContainer = document.createElement('div');
      kContainer.className = 'kaleidoscope-container';
      for (let i = 0; i < 6; i++) {
        const item = document.createElement('div');
        item.className = `kaleidoscope-item item-${i}`;
        kContainer.appendChild(item);
      }
      logoRenderer.appendChild(kContainer);
    },
    cleanup: (logoRenderer) => {
      const kContainer = logoRenderer.querySelector('.kaleidoscope-container');
      if (kContainer) kContainer.remove();
    }
  },

  'dna-helix': {
    name: 'DNA Helix Orbits',
    className: 'anim-dna-helix',
    description: 'Sinusoidal particle stream orbits behind the logo',
    requiresSvg: false,
    keyframes: `@keyframes dna-bounce {
  0%, 100% { transform: translateY(-50px) scale(0.7); opacity: 0.3; }
  50% { transform: translateY(50px) scale(1.1); opacity: 0.95; }
}`,
    setup: (logoRenderer) => {
      const dna = document.createElement('div');
      dna.className = 'dna-helix-container';
      for (let i = 0; i < 12; i++) {
        const strand1 = document.createElement('div');
        strand1.className = `dna-node strand-1 node-${i}`;
        strand1.style.animationDelay = `calc(var(--animation-duration) * ${i / 12} * -1)`;
        const strand2 = document.createElement('div');
        strand2.className = `dna-node strand-2 node-${i}`;
        strand2.style.animationDelay = `calc(var(--animation-duration) * (${i / 12} + 0.5) * -1)`;
        dna.appendChild(strand1);
        dna.appendChild(strand2);
      }
      logoRenderer.appendChild(dna);
    },
    cleanup: (logoRenderer) => {
      const dna = logoRenderer.querySelector('.dna-helix-container');
      if (dna) dna.remove();
    }
  },

  'quantum-blur': {
    name: 'Quantum Superposition',
    className: 'anim-quantum-blur',
    description: 'Horizontal blur displacement with fading duplicates',
    requiresSvg: false,
    keyframes: `@keyframes quantum-displace {
  0%, 100% { transform: scale(var(--logo-scale)) translateX(0); filter: blur(0px); opacity: 1; }
  25% { transform: scale(var(--logo-scale)) translateX(-15px); filter: blur(4px); opacity: 0.7; }
  30% { transform: scale(var(--logo-scale)) translateX(10px); filter: blur(2px); opacity: 0.85; }
  65% { transform: scale(var(--logo-scale)) translateX(18px); filter: blur(5px); opacity: 0.6; }
  72% { transform: scale(var(--logo-scale)) translateX(-8px); filter: blur(1px); opacity: 0.9; }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'solar-flare': {
    name: 'Solar Corona Flare',
    className: 'anim-solar-flare',
    description: 'Expanding radial light ray flare animations',
    requiresSvg: false,
    keyframes: `@keyframes solar-pulse {
  0%, 100% { transform: scale(0.9); opacity: 0.15; filter: blur(6px); }
  50% { transform: scale(2.4); opacity: 0.8; filter: blur(16px); }
}`,
    setup: (logoRenderer) => {
      const flare = document.createElement('div');
      flare.className = 'solar-flare-corona';
      logoRenderer.appendChild(flare);
    },
    cleanup: (logoRenderer) => {
      const flare = logoRenderer.querySelector('.solar-flare-corona');
      if (flare) flare.remove();
    }
  },

  'supernova': {
    name: 'Supernova Explosion',
    className: 'anim-supernova',
    description: 'Instant contraction followed by a massive luminous blast',
    requiresSvg: false,
    keyframes: `@keyframes supernova-implode-explode {
  0% { transform: scale(var(--logo-scale)); opacity: 1; filter: none; }
  25% { transform: scale(calc(var(--logo-scale) * 0.25)); opacity: 0.9; filter: brightness(3); }
  28% { transform: scale(calc(var(--logo-scale) * 3.5)); opacity: 0; filter: brightness(10) blur(10px); }
  35%, 100% { transform: scale(var(--logo-scale)); opacity: 1; filter: none; }
}
@keyframes supernova-shockwave {
  0% { transform: scale(0.1); opacity: 1; }
  25% { transform: scale(0.1); opacity: 1; }
  45% { transform: scale(3.5); opacity: 0; }
  100% { transform: scale(3.5); opacity: 0; }
}`,
    setup: (logoRenderer) => {
      const sw = document.createElement('div');
      sw.className = 'supernova-shockwave';
      logoRenderer.appendChild(sw);
    },
    cleanup: (logoRenderer) => {
      const sw = logoRenderer.querySelector('.supernova-shockwave');
      if (sw) sw.remove();
    }
  },

  'ghost-echo': {
    name: 'Spectral Ghost Echo',
    className: 'anim-ghost-echo',
    description: 'Consecutive expanding semi-transparent duplicate echoes',
    requiresSvg: false,
    keyframes: `@keyframes ghost-echo-anim {
  0% { transform: scale(var(--logo-scale)); opacity: 0.7; }
  100% { transform: scale(calc(var(--logo-scale) * 1.9)); opacity: 0; }
}`,
    setup: (logoRenderer) => {
      let maskUrl = '';
      const svgEl = logoRenderer.querySelector('svg');
      const imgEl = logoRenderer.querySelector('img');
      if (svgEl) {
        const svgString = new XMLSerializer().serializeToString(svgEl);
        maskUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(svgString)}")`;
      } else if (imgEl) {
        maskUrl = `url("${imgEl.src}")`;
      }
      if (!maskUrl) return;

      const cont = document.createElement('div');
      cont.className = 'ghost-echo-container';
      for (let i = 0; i < 3; i++) {
        const echo = document.createElement('div');
        echo.className = `ghost-echo-node echo-${i}`;
        echo.style.backgroundImage = svgEl ? 'none' : `url("${imgEl.src}")`;
        if (svgEl) {
          echo.style.maskImage = maskUrl;
          echo.style.webkitMaskImage = maskUrl;
          echo.style.backgroundColor = 'var(--text-primary)';
        }
        echo.style.animationDelay = `calc(var(--animation-duration) * ${i / 3} * -1)`;
        cont.appendChild(echo);
      }
      logoRenderer.appendChild(cont);
    },
    cleanup: (logoRenderer) => {
      const cont = logoRenderer.querySelector('.ghost-echo-container');
      if (cont) cont.remove();
    }
  },

  'mechanical-gear': {
    name: 'Mechanical Gear',
    className: 'anim-mechanical-gear',
    description: 'Stair-step mechanical gear-tooth rotation',
    requiresSvg: false,
    keyframes: `@keyframes mechanical-click {
  0%, 10% { transform: scale(var(--logo-scale)) rotate(0deg); }
  12.5%, 22.5% { transform: scale(var(--logo-scale)) rotate(45deg); }
  25%, 35% { transform: scale(var(--logo-scale)) rotate(90deg); }
  37.5%, 47.5% { transform: scale(var(--logo-scale)) rotate(135deg); }
  50%, 60% { transform: scale(var(--logo-scale)) rotate(180deg); }
  62.5%, 72.5% { transform: scale(var(--logo-scale)) rotate(225deg); }
  75%, 85% { transform: scale(var(--logo-scale)) rotate(270deg); }
  87.5%, 97.5% { transform: scale(var(--logo-scale)) rotate(315deg); }
  100% { transform: scale(var(--logo-scale)) rotate(360deg); }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'sonar-pulse': {
    name: 'Sonar Pulse',
    className: 'anim-sonar-pulse',
    description: 'Sleek sonar sweep line synced with expanding sound waves',
    requiresSvg: false,
    keyframes: `@keyframes sonar-ping {
  0% { transform: scale(0.5); opacity: 0.8; }
  100% { transform: scale(2.4); opacity: 0; }
}
@keyframes sonar-sweep-rotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}`,
    setup: (logoRenderer) => {
      const sw = document.createElement('div');
      sw.className = 'sonar-sweep-disk';
      const w1 = document.createElement('div');
      w1.className = 'sonar-ping-wave wave-1';
      const w2 = document.createElement('div');
      w2.className = 'sonar-ping-wave wave-2';

      logoRenderer.appendChild(sw);
      logoRenderer.appendChild(w1);
      logoRenderer.appendChild(w2);
    },
    cleanup: (logoRenderer) => {
      const disk = logoRenderer.querySelector('.sonar-sweep-disk');
      if (disk) disk.remove();
      const waves = logoRenderer.querySelectorAll('.sonar-ping-wave');
      waves.forEach(w => w.remove());
    }
  },

  'shatter-split': {
    name: 'Shatter Split',
    className: 'anim-shatter-split',
    description: 'Logo quadrants split apart diagonally and re-converge',
    requiresSvg: false,
    keyframes: `@keyframes shatter-1 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-30px, -30px); }
}
@keyframes shatter-2 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(30px, -30px); }
}
@keyframes shatter-3 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-30px, 30px); }
}
@keyframes shatter-4 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(30px, 30px); }
}`,
    setup: (logoRenderer) => {
      let maskUrl = '';
      const svgEl = logoRenderer.querySelector('svg');
      const imgEl = logoRenderer.querySelector('img');
      if (svgEl) {
        const svgString = new XMLSerializer().serializeToString(svgEl);
        maskUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(svgString)}")`;
      } else if (imgEl) {
        maskUrl = `url("${imgEl.src}")`;
      }
      if (!maskUrl) return;

      const cont = document.createElement('div');
      cont.className = 'shatter-split-container';
      for (let i = 1; i <= 4; i++) {
        const quad = document.createElement('div');
        quad.className = `shatter-quad quad-${i}`;
        if (svgEl) {
          quad.style.maskImage = maskUrl;
          quad.style.webkitMaskImage = maskUrl;
          quad.style.backgroundColor = 'var(--text-primary)';
        } else if (imgEl) {
          quad.style.backgroundImage = `url("${imgEl.src}")`;
        }
        cont.appendChild(quad);
      }
      logoRenderer.appendChild(cont);
      if (svgEl) svgEl.style.opacity = '0';
      if (imgEl) imgEl.style.opacity = '0';
    },
    cleanup: (logoRenderer) => {
      const cont = logoRenderer.querySelector('.shatter-split-container');
      if (cont) cont.remove();
      const svgEl = logoRenderer.querySelector('svg');
      const imgEl = logoRenderer.querySelector('img');
      if (svgEl) svgEl.style.removeProperty('opacity');
      if (imgEl) imgEl.style.removeProperty('opacity');
    }
  },

  'matrix-scan': {
    name: 'Matrix Line Scan',
    className: 'anim-matrix-scan',
    description: 'Dynamic intersecting horizontal and vertical laser scanlines',
    requiresSvg: false,
    keyframes: `@keyframes scan-h {
  0% { top: -10%; }
  100% { top: 110%; }
}
@keyframes scan-v {
  0% { left: -10%; }
  100% { left: 110%; }
}`,
    setup: (logoRenderer) => {
      const hLine = document.createElement('div');
      hLine.className = 'scanline horizontal';
      const vLine = document.createElement('div');
      vLine.className = 'scanline vertical';
      logoRenderer.appendChild(hLine);
      logoRenderer.appendChild(vLine);
    },
    cleanup: (logoRenderer) => {
      const lines = logoRenderer.querySelectorAll('.scanline');
      lines.forEach(l => l.remove());
    }
  },

  'retro-bounce': {
    name: '8-Bit Retro Bounce',
    className: 'anim-retro-bounce',
    description: 'Pixelated 8-bit staircase hop curves',
    requiresSvg: false,
    keyframes: `@keyframes retro-hop {
  0%, 100% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(0); }
  25% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(-35px); }
  30% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(-35px); }
  50% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(0); }
  75% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(-15px); }
  80% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translateY(-15px); }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'tsunami-wave': {
    name: 'Tsunami Wave Sweep',
    className: 'anim-tsunami-wave',
    description: 'Horizontal rolling liquid surge passing through logo',
    requiresSvg: false,
    keyframes: `@keyframes tsunami-roll {
  0% { left: -150%; }
  100% { left: 150%; }
}`,
    setup: (logoRenderer) => {
      let maskUrl = '';
      const svgEl = logoRenderer.querySelector('svg');
      const imgEl = logoRenderer.querySelector('img');
      if (svgEl) {
        const svgString = new XMLSerializer().serializeToString(svgEl);
        maskUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(svgString)}")`;
      } else if (imgEl) {
        maskUrl = `url("${imgEl.src}")`;
      }
      if (!maskUrl) return;

      const cont = document.createElement('div');
      cont.id = 'tsunamiContainer';
      cont.className = 'tsunami-container';
      cont.style.maskImage = maskUrl;
      cont.style.webkitMaskImage = maskUrl;

      const surge = document.createElement('div');
      surge.className = 'tsunami-surge';
      cont.appendChild(surge);
      logoRenderer.appendChild(cont);
      if (svgEl) svgEl.style.opacity = '0.2';
      if (imgEl) imgEl.style.opacity = '0.2';
    },
    cleanup: (logoRenderer) => {
      const cont = document.getElementById('tsunamiContainer');
      if (cont) cont.remove();
      const svgEl = logoRenderer.querySelector('svg');
      const imgEl = logoRenderer.querySelector('img');
      if (svgEl) svgEl.style.removeProperty('opacity');
      if (imgEl) imgEl.style.removeProperty('opacity');
    }
  },

  'hologram-flicker': {
    name: 'Holographic Glitch',
    className: 'anim-hologram-flicker',
    description: 'High-frequency horizontal scanline glitching',
    requiresSvg: false,
    keyframes: `@keyframes holo-jitter {
  0%, 100% {
    transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translate(0, 0) skew(0deg);
    filter: drop-shadow(0 0 0 transparent) brightness(1);
    opacity: 0.95;
  }
  9% {
    transform: scale(calc(var(--logo-scale) * 1.03)) rotate(calc(var(--logo-rotate) + 1deg)) translate(-6px, 2px) skew(-3deg);
    filter: drop-shadow(-4px 0 0 #00f0ff) drop-shadow(4px 0 0 #ff0077) brightness(1.2);
    opacity: 0.8;
  }
  11% {
    transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translate(0, 0) skew(0deg);
    filter: none;
    opacity: 0.95;
  }
  24% {
    transform: scale(calc(var(--logo-scale) * 0.97)) rotate(calc(var(--logo-rotate) - 0.5deg)) translate(8px, -1px) skew(5deg);
    filter: drop-shadow(-2px -2px 0 #00ff88) drop-shadow(3px 1px 0 #ff00ff) brightness(1.4);
    opacity: 0.6;
  }
  26% {
    transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translate(0, 0) skew(0deg);
    filter: none;
    opacity: 0.95;
  }
  50% {
    transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translate(0, 0) skew(0deg);
    filter: none;
    opacity: 0.95;
  }
  78% {
    transform: scale(calc(var(--logo-scale) * 1.05)) rotate(calc(var(--logo-rotate) + 0.5deg)) translate(-10px, -4px) skew(-8deg);
    filter: drop-shadow(-6px 0 0 #00ffff) drop-shadow(6px 0 0 #ff00ff) brightness(1.8) contrast(1.5);
    opacity: 0.4;
  }
  80% {
    transform: scale(calc(var(--logo-scale) * 0.98)) rotate(var(--logo-rotate)) translate(6px, 3px) skew(2deg);
    filter: drop-shadow(3px -1px 0 #00ffff) drop-shadow(-3px 2px 0 #ff00ff) brightness(1.3);
    opacity: 0.75;
  }
  82% {
    transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)) translate(0, 0) skew(0deg);
    filter: none;
    opacity: 0.95;
  }
}`,
    setup: (logoRenderer) => {
      const overlay = document.createElement('div');
      overlay.className = 'hologram-scan-overlay';
      logoRenderer.appendChild(overlay);
    },
    cleanup: (logoRenderer) => {
      const overlay = logoRenderer.querySelector('.hologram-scan-overlay');
      if (overlay) overlay.remove();
    }
  },

  'particle-assemble': {
    name: 'Particle Assembler',
    className: 'anim-particle-assemble',
    description: 'Surrounding constellation dots flying inward to form the shape',
    requiresSvg: false,
    keyframes: `@keyframes dot-converge-1 {
  0% { transform: translate(-100px, -80px) scale(0); opacity: 0; }
  40% { transform: translate(-30px, -20px) scale(1); opacity: 0.8; }
  70% { transform: translate(0, 0) scale(0); opacity: 0; }
  100% { transform: translate(0, 0) scale(0); opacity: 0; }
}
@keyframes dot-converge-2 {
  0% { transform: translate(110px, -70px) scale(0); opacity: 0; }
  45% { transform: translate(30px, -15px) scale(1); opacity: 0.8; }
  72% { transform: translate(0, 0) scale(0); opacity: 0; }
  100% { transform: translate(0, 0) scale(0); opacity: 0; }
}
@keyframes dot-converge-3 {
  0% { transform: translate(-90px, 90px) scale(0); opacity: 0; }
  50% { transform: translate(-25px, 20px) scale(1); opacity: 0.8; }
  75% { transform: translate(0, 0) scale(0); opacity: 0; }
  100% { transform: translate(0, 0) scale(0); opacity: 0; }
}
@keyframes dot-converge-4 {
  0% { transform: translate(100px, 100px) scale(0); opacity: 0; }
  55% { transform: translate(25px, 25px) scale(1); opacity: 0.8; }
  78% { transform: translate(0, 0) scale(0); opacity: 0; }
  100% { transform: translate(0, 0) scale(0); opacity: 0; }
}
@keyframes logo-reveal {
  0%, 45% { opacity: 0.15; transform: scale(calc(var(--logo-scale) * 0.9)); }
  70%, 100% { opacity: 1; transform: scale(var(--logo-scale)); }
}`,
    setup: (logoRenderer) => {
      for (let i = 1; i <= 4; i++) {
        const dot = document.createElement('div');
        dot.className = `assemble-dot dot-${i}`;
        logoRenderer.appendChild(dot);
      }
    },
    cleanup: (logoRenderer) => {
      const dots = logoRenderer.querySelectorAll('.assemble-dot');
      dots.forEach(d => d.remove());
    }
  },

  'electric-discharge': {
    name: 'Electric Discharge',
    className: 'anim-electric-discharge',
    description: 'Electric sparks radiating dynamically from center',
    requiresSvg: false,
    keyframes: `@keyframes spark-explode {
  0% { transform: scale(0.3) rotate(0deg); opacity: 0; }
  10% { opacity: 1; }
  50% { transform: scale(1.6) rotate(15deg); opacity: 0.8; }
  80% { transform: scale(2) rotate(30deg); opacity: 0; }
  100% { transform: scale(2) rotate(30deg); opacity: 0; }
}`,
    setup: (logoRenderer) => {
      for (let i = 1; i <= 3; i++) {
        const spark = document.createElement('div');
        spark.className = `discharge-spark spark-${i}`;
        logoRenderer.appendChild(spark);
      }
    },
    cleanup: (logoRenderer) => {
      const sparks = logoRenderer.querySelectorAll('.discharge-spark');
      sparks.forEach(s => s.remove());
    }
  },

  'black-hole': {
    name: 'Event Horizon',
    className: 'anim-black-hole',
    description: 'Imploding swirling collapse down to zero scale',
    requiresSvg: false,
    keyframes: `@keyframes black-hole-collapse {
  0% { transform: scale(var(--logo-scale)) rotate(0deg); opacity: 1; filter: none; }
  45% { transform: scale(calc(var(--logo-scale) * 1.25)) rotate(-30deg); opacity: 0.9; }
  75% { transform: scale(0) rotate(720deg); opacity: 0; filter: blur(8px); }
  90%, 100% { transform: scale(var(--logo-scale)) rotate(0deg); opacity: 1; filter: none; }
}`,
    setup: () => {},
    cleanup: () => {}
  },

  'folding-cube': {
    name: 'Folding Dimensional Cube',
    className: 'anim-folding-cube',
    description: 'Sleek 3D geometric panel folding transitions',
    requiresSvg: false,
    keyframes: `@keyframes cube-fold {
  0%, 100% { transform: scale(var(--logo-scale)) rotateY(0deg) rotateX(0deg) skew(0deg); }
  25% { transform: scale(var(--logo-scale)) rotateY(90deg) rotateX(0deg) skew(0deg, 10deg); }
  50% { transform: scale(var(--logo-scale)) rotateY(180deg) rotateX(90deg) skew(-10deg, 0deg); }
  75% { transform: scale(var(--logo-scale)) rotateY(270deg) rotateX(180deg) skew(0deg, -10deg); }
}`,
    setup: (logoRenderer) => {
      logoRenderer.style.perspective = '800px';
    },
    cleanup: (logoRenderer) => {
      logoRenderer.style.removeProperty('perspective');
    }
  },

  'smoke-rise': {
    name: 'Ethereal Smoke',
    className: 'anim-smoke-rise',
    description: 'Ascending blurry smoke trail silhouettes fading upwards',
    requiresSvg: false,
    keyframes: `@keyframes smoke-ascend {
  0% { transform: translateY(80px) scale(0.65); filter: blur(5px); opacity: 0; }
  20% { opacity: 0.6; }
  100% { transform: translateY(-110px) scale(1.6); filter: blur(22px); opacity: 0; }
}`,
    setup: (logoRenderer) => {
      let maskUrl = '';
      const svgEl = logoRenderer.querySelector('svg');
      const imgEl = logoRenderer.querySelector('img');
      if (svgEl) {
        const svgString = new XMLSerializer().serializeToString(svgEl);
        maskUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(svgString)}")`;
      } else if (imgEl) {
        maskUrl = `url("${imgEl.src}")`;
      }
      if (!maskUrl) return;

      const cont = document.createElement('div');
      cont.className = 'smoke-rise-container';
      for (let i = 1; i <= 3; i++) {
        const trail = document.createElement('div');
        trail.className = `smoke-trail trail-${i}`;
        trail.style.backgroundImage = svgEl ? 'none' : `url("${imgEl.src}")`;
        if (svgEl) {
          trail.style.maskImage = maskUrl;
          trail.style.webkitMaskImage = maskUrl;
          trail.style.backgroundColor = 'var(--text-primary)';
        }
        trail.style.animationDelay = `calc(var(--animation-duration) * ${i / 3} * -1)`;
        cont.appendChild(trail);
      }
      logoRenderer.appendChild(cont);
    },
    cleanup: (logoRenderer) => {
      const cont = logoRenderer.querySelector('.smoke-rise-container');
      if (cont) cont.remove();
    }
  },

  'hyperdrive': {
    name: 'Hyperdrive Warp',
    className: 'anim-hyperdrive',
    description: 'Intense concentric radial starfield warp blur expansion',
    requiresSvg: false,
    keyframes: `@keyframes warp-logo {
  0%, 100% { transform: scale(var(--logo-scale)) rotate(var(--logo-rotate)); filter: none; }
  45% { transform: scale(calc(var(--logo-scale) * 0.85)); filter: blur(1px); }
  60% { transform: scale(calc(var(--logo-scale) * 2.8)); filter: blur(15px); opacity: 0; }
  65% { transform: scale(0.1); filter: blur(20px); opacity: 0; }
  80% { transform: scale(calc(var(--logo-scale) * 1.1)); filter: blur(2px); opacity: 1; }
}
@keyframes warp-star {
  0% { transform: scale(0.2) rotate(0deg); opacity: 0; }
  45% { transform: scale(0.2) rotate(0deg); opacity: 0; }
  60% { transform: scale(3.5) rotate(45deg); opacity: 0.9; }
  75% { transform: scale(4.5) rotate(90deg); opacity: 0; }
  100% { transform: scale(4.5) rotate(90deg); opacity: 0; }
}`,
    setup: (logoRenderer) => {
      for (let i = 1; i <= 3; i++) {
        const star = document.createElement('div');
        star.className = `hyperdrive-star star-${i}`;
        logoRenderer.appendChild(star);
      }
    },
    cleanup: (logoRenderer) => {
      const stars = logoRenderer.querySelectorAll('.hyperdrive-star');
      stars.forEach(s => s.remove());
    }
  },

  'compass-spin': {
    name: 'Navigational Compass',
    className: 'anim-compass-spin',
    description: 'Steady 360-degree rotation with soft inertia rebound',
    requiresSvg: false,
    keyframes: `@keyframes compass-rotate {
  0% { transform: scale(var(--logo-scale)) rotate(0deg); }
  40% { transform: scale(var(--logo-scale)) rotate(370deg); }
  50% { transform: scale(var(--logo-scale)) rotate(355deg); }
  60% { transform: scale(var(--logo-scale)) rotate(360deg); }
  100% { transform: scale(var(--logo-scale)) rotate(360deg); }
}`,
    setup: () => {},
    cleanup: () => {}
  }
};
