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
  }
};
