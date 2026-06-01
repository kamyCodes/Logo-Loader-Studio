/**
 * exporter.js
 * Compiles and formats exported code snippets for direct brand use.
 * Supports clean Single SVG files, raw HTML/CSS sheets, and premium React (JSX vs TSX) components.
 */

window.exporter = {
  // Returns HTML/SVG elements for overlays required by complex animations
  getOverlayMarkup: (presetId, isImage = false, imgSrc = '') => {
    switch (presetId) {
      case 'liquid':
        return `<div class="liquid-wave-container" style="mask-image: url('${isImage ? imgSrc : '...'}'); -webkit-mask-image: url('${isImage ? imgSrc : '...'}')"><div class="liquid-wave"></div></div>`;
      case 'holo-sheen':
        return `<div class="holo-sheen-container" style="mask-image: url('${isImage ? imgSrc : '...'}'); -webkit-mask-image: url('${isImage ? imgSrc : '...'}')"><div class="holo-sheen"></div></div>`;
      case 'double-eclipse':
        return `<div class="eclipse-ring ring-1"></div><div class="eclipse-ring ring-2"></div>`;
      case 'seismic-ripple':
        return `<div class="seismic-ring ring-1"></div><div class="seismic-ring ring-2"></div><div class="seismic-ring ring-3"></div>`;
      case 'radar-scan':
        return `<div class="radar-sweep-line"></div>`;
      case 'matrix-rain':
        return `<div class="matrix-rain-container" style="mask-image: url('${isImage ? imgSrc : '...'}'); -webkit-mask-image: url('${isImage ? imgSrc : '...'}')">
          <div class="matrix-rain-layer layer-0"></div>
          <div class="matrix-rain-layer layer-1"></div>
          <div class="matrix-rain-layer layer-2"></div>
          <div class="matrix-rain-layer layer-3"></div>
        </div>`;
      case 'crossing-orbits':
        return `<div class="orbit-ring orbit-cross-1"><div class="orbit-dot dot-1"></div></div>
        <div class="orbit-ring orbit-cross-2"><div class="orbit-dot dot-2"></div></div>`;
      case 'ripple-cascade':
        return `<div class="ripple-cascade-ring ring-1"></div>
        <div class="ripple-cascade-ring ring-2"></div>
        <div class="ripple-cascade-ring ring-3"></div>
        <div class="ripple-cascade-ring ring-4"></div>`;
      case 'aurora-flow':
        return `<div class="aurora-backdrop-glow"></div>`;
      case 'kaleidoscope':
        return `<div class="kaleidoscope-container">
          <div class="kaleidoscope-item item-0"></div>
          <div class="kaleidoscope-item item-1"></div>
          <div class="kaleidoscope-item item-2"></div>
          <div class="kaleidoscope-item item-3"></div>
          <div class="kaleidoscope-item item-4"></div>
          <div class="kaleidoscope-item item-5"></div>
        </div>`;
      case 'dna-helix':
        let nodes = '<div class="dna-helix-container">';
        for (let i = 0; i < 12; i++) {
          nodes += `<div class="dna-node strand-1 node-${i}" style="animation-delay: calc(var(--animation-duration) * ${i / 12} * -1)"></div>`;
          nodes += `<div class="dna-node strand-2 node-${i}" style="animation-delay: calc(var(--animation-duration) * (${i / 12} + 0.5) * -1)"></div>`;
        }
        nodes += '</div>';
        return nodes;
      case 'solar-flare':
        return `<div class="solar-flare-corona"></div>`;
      case 'supernova':
        return `<div class="supernova-shockwave"></div>`;
      case 'ghost-echo':
        let echoes = '<div class="ghost-echo-container">';
        for (let i = 0; i < 3; i++) {
          echoes += `<div class="ghost-echo-node echo-${i}" style="background-image: ${isImage ? `url(${imgSrc})` : 'none'}; animation-delay: calc(var(--animation-duration) * ${i / 3} * -1)"></div>`;
        }
        echoes += '</div>';
        return echoes;
      case 'sonar-pulse':
        return `<div class="sonar-sweep-disk"></div>
        <div class="sonar-ping-wave wave-1"></div>
        <div class="sonar-ping-wave wave-2" style="animation-delay: -1.2s"></div>`;
      case 'shatter-split':
        return `<div class="shatter-split-container">
          <div class="shatter-quad quad-1" style="mask-image: url('${isImage ? imgSrc : '...'}'); -webkit-mask-image: url('${isImage ? imgSrc : '...'}')"></div>
          <div class="shatter-quad quad-2" style="mask-image: url('${isImage ? imgSrc : '...'}'); -webkit-mask-image: url('${isImage ? imgSrc : '...'}')"></div>
          <div class="shatter-quad quad-3" style="mask-image: url('${isImage ? imgSrc : '...'}'); -webkit-mask-image: url('${isImage ? imgSrc : '...'}')"></div>
          <div class="shatter-quad quad-4" style="mask-image: url('${isImage ? imgSrc : '...'}'); -webkit-mask-image: url('${isImage ? imgSrc : '...'}')"></div>
        </div>`;
      case 'matrix-scan':
        return `<div class="scanline horizontal"></div><div class="scanline vertical"></div>`;
      case 'tsunami-wave':
        return `<div class="tsunami-container" style="mask-image: url('${isImage ? imgSrc : '...'}'); -webkit-mask-image: url('${isImage ? imgSrc : '...'}')"><div class="tsunami-surge"></div></div>`;
      case 'hologram-flicker':
        return `<div class="hologram-scan-overlay"></div>`;
      case 'particle-assemble':
        return `<div class="assemble-dot dot-1"></div>
        <div class="assemble-dot dot-2"></div>
        <div class="assemble-dot dot-3"></div>
        <div class="assemble-dot dot-4"></div>`;
      case 'electric-discharge':
        return `<div class="discharge-spark spark-1" style="animation-delay: 0s"></div>
        <div class="discharge-spark spark-2" style="animation-delay: -0.6s"></div>
        <div class="discharge-spark spark-3" style="animation-delay: -1.2s"></div>`;
      case 'smoke-rise':
        let smoke = '<div class="smoke-rise-container">';
        for (let i = 1; i <= 3; i++) {
          const delays = [0, -0.9, -1.8];
          smoke += `<div class="smoke-trail trail-${i}" style="background-image: ${isImage ? `url(${imgSrc})` : 'none'}; animation-delay: calc(var(--animation-duration) * ${delays[i-1] / 2.8} * -1)"></div>`;
        }
        smoke += '</div>';
        return smoke;
      case 'hyperdrive':
        return `<div class="hyperdrive-star star-1" style="animation-delay: 0s"></div>
        <div class="hyperdrive-star star-2" style="animation-delay: -0.8s"></div>
        <div class="hyperdrive-star star-3" style="animation-delay: -1.6s"></div>`;
      default:
        return '';
    }
  },

  // Registry of animation linkages
  animationNames: {
    'pulse': 'logo-pulse',
    'glow': 'logo-glow',
    '3d-flip': 'logo-3d-flip',
    'elastic-bounce': 'logo-elastic-bounce',
    'glitch': 'logo-glitch',
    'liquid': 'logo-pulse', // uses standard pulse for backing, wave animate handled separately
    'double-eclipse': 'logo-pulse',
    'seismic-ripple': 'seismic-beat',
    'radar-scan': 'radar-logo-glow',
    'holo-sheen': 'logo-pulse', // uses standard pulse for backing, sheen handled separately
    'ink-reveal': 'ink-spread',
    'gravity-settle': 'gravity-settle',
    'pendulum-swing': 'pendulum-swing',
    'vortex-spin': 'vortex-spin',
    'heartbeat-ekg': 'heartbeat-ekg',
    'neon-flicker': 'neon-flicker',
    'matrix-rain': 'logo-pulse',
    'crossing-orbits': 'logo-pulse',
    'spin-reveal': 'spin-reveal',
    'jello-wobble': 'jello-wobble',
    'ripple-cascade': 'logo-pulse',
    'magnetic-attract': 'magnetic-tremor',
    'aurora-flow': 'logo-pulse',
    'kaleidoscope': 'logo-pulse',
    'dna-helix': 'logo-pulse',
    'quantum-blur': 'quantum-displace',
    'solar-flare': 'logo-pulse',
    'supernova': 'supernova-implode-explode',
    'ghost-echo': 'logo-pulse',
    'mechanical-gear': 'mechanical-click',
    'sonar-pulse': 'logo-pulse',
    'shatter-split': 'logo-pulse',
    'matrix-scan': 'logo-pulse',
    'retro-bounce': 'retro-hop',
    'tsunami-wave': 'logo-pulse',
    'hologram-flicker': 'holo-jitter',
    'particle-assemble': 'logo-reveal',
    'electric-discharge': 'logo-pulse',
    'black-hole': 'black-hole-collapse',
    'folding-cube': 'cube-fold',
    'smoke-rise': 'logo-pulse',
    'hyperdrive': 'warp-logo',
    'compass-spin': 'compass-rotate'
  },

  // Compile active layouts
  generateCode: (presetId, fileData, settings, isTypeScript = false) => {
    const preset = window.presetsRegistry[presetId];
    if (!preset) return { svg: '', html: '', react: '' };

    const cssVars = `
  --logo-scale: ${settings.scale};
  --logo-rotate: ${settings.rotate}deg;
  --logo-blur: ${settings.blur}px;
  --logo-glow-color: ${settings.glowColor};
  --logo-glow-strength: ${settings.glowStrength}px;
  --animation-duration: ${settings.duration}s;
  --animation-delay: ${settings.delay}s;
  --animation-easing: ${settings.easing};
  --liquid-wave-color: ${settings.liquidColor};`;

    return {
      svg: window.exporter.generateSvgExport(presetId, fileData, settings, cssVars),
      html: window.exporter.generateHtmlCssExport(presetId, fileData, settings, cssVars),
      react: window.exporter.generateReactExport(presetId, fileData, settings, cssVars, isTypeScript)
    };
  },

  // 1. Single standalone SVG compiler
  generateSvgExport: (presetId, fileData, settings, cssVars) => {
    const preset = window.presetsRegistry[presetId];
    if (fileData.type !== 'svg') {
      // Image backing SVG wrapper
      const size = 200;
      return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .logo-raster-container {
        ${cssVars.trim()}
        transform-origin: center center;
        transform: scale(var(--logo-scale)) rotate(var(--logo-rotate));
        filter: blur(var(--logo-blur)) drop-shadow(0 0 var(--logo-glow-strength) var(--logo-glow-color));
        animation: ${window.exporter.animationNames[presetId] || 'logo-pulse'} var(--animation-duration) var(--animation-easing) infinite var(--animation-delay);
      }
      ${preset.keyframes}
    </style>
  </defs>
  <g class="logo-raster-container">
    <image href="${fileData.content}" x="0" y="0" width="${size}" height="${size}" />
  </g>
</svg>`;
    }

    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(fileData.content, 'image/svg+xml');
      const svgEl = doc.querySelector('svg');
      
      if (!svgEl) return 'Invalid SVG content.';

      // Apply base animation class
      svgEl.classList.add(preset.className);

      // Setup special presets masks/wrappers (Holo Sheen and Liquid Horizon)
      if (presetId === 'liquid') {
        const origContent = svgEl.innerHTML;
        const maskId = `liquid-mask-${Math.round(Math.random() * 10000)}`;
        
        const defs = doc.createElementNS('http://www.w3.org/2000/svg', 'defs');
        defs.innerHTML = `
          <mask id="${maskId}">
            <g fill="#ffffff">${origContent}</g>
          </mask>
        `;
        
        const bgGroup = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
        bgGroup.setAttribute('opacity', '0.15');
        bgGroup.innerHTML = origContent;
        
        const waveGroup = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
        waveGroup.setAttribute('mask', `url(#${maskId})`);
        waveGroup.innerHTML = `<rect width="200%" height="200%" x="-50%" y="100%" fill="var(--liquid-wave-color, var(--text-primary, #ffffff))" class="liquid-wave-svg" />`;
        
        svgEl.innerHTML = '';
        svgEl.appendChild(defs);
        svgEl.appendChild(bgGroup);
        svgEl.appendChild(waveGroup);
      } else if (presetId === 'holo-sheen') {
        const origContent = svgEl.innerHTML;
        const maskId = `sheen-mask-${Math.round(Math.random() * 10000)}`;
        
        const defs = doc.createElementNS('http://www.w3.org/2000/svg', 'defs');
        defs.innerHTML = `
          <mask id="${maskId}">
            <g fill="#ffffff">${origContent}</g>
          </mask>
          <linearGradient id="sheenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="transparent" />
            <stop offset="45%" stop-color="rgba(255,255,255,0.4)" />
            <stop offset="50%" stop-color="rgba(255,255,255,0.8)" />
            <stop offset="55%" stop-color="rgba(255,255,255,0.4)" />
            <stop offset="100%" stop-color="transparent" />
          </linearGradient>
        `;
        
        const baseGroup = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
        baseGroup.innerHTML = origContent;
        
        const sheenGroup = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
        sheenGroup.setAttribute('mask', `url(#${maskId})`);
        sheenGroup.innerHTML = `<rect width="300%" height="100%" x="-150%" y="0" fill="url(#sheenGrad)" class="holo-sheen-svg" />`;
        
        svgEl.innerHTML = '';
        svgEl.appendChild(defs);
        svgEl.appendChild(baseGroup);
        svgEl.appendChild(sheenGroup);
      }

      // Append standard style block
      const styleEl = doc.createElementNS('http://www.w3.org/2000/svg', 'style');
      styleEl.textContent = `
        .${preset.className} {
          ${cssVars.trim()}
          transform-origin: center center;
          display: block;
          max-width: 100%;
          max-height: 100%;
          transform: scale(var(--logo-scale)) rotate(var(--logo-rotate));
          filter: blur(var(--logo-blur)) drop-shadow(0 0 var(--logo-glow-strength) var(--logo-glow-color));
          
          /* Keyframes link */
          animation: ${window.exporter.animationNames[presetId] || 'logo-pulse'} var(--animation-duration) var(--animation-easing) infinite var(--animation-delay);
        }

        ${presetId === 'line-draw' ? `
        .${preset.className} path, .${preset.className} rect, .${preset.className} circle, .${preset.className} polygon {
          stroke-dasharray: var(--stroke-length, 800);
          stroke-dashoffset: var(--stroke-length, 800);
          animation: logo-line-draw var(--animation-duration) var(--animation-easing) infinite var(--animation-delay);
        }
        ` : ''}

        ${presetId === 'liquid' ? `
        .liquid-wave-svg {
          animation: wave-rise var(--animation-duration, 4s) var(--animation-easing, ease-in-out) infinite alternate, spin-wave 6s linear infinite;
          transform-origin: center center;
          border-radius: 43%;
        }
        @keyframes wave-rise { 0% { y: 100%; } 100% { y: -20%; } }
        @keyframes spin-wave { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        ` : ''}

        ${presetId === 'holo-sheen' ? `
        .holo-sheen-svg {
          animation: holo-sweep var(--animation-duration, 2s) ease-in-out infinite;
        }
        @keyframes holo-sweep { 0% { x: -150%; } 100% { x: 150%; } }
        ` : ''}

        ${preset.keyframes}
      `;
      
      svgEl.insertBefore(styleEl, svgEl.firstChild);
      return new XMLSerializer().serializeToString(svgEl);

    } catch (e) {
      console.error(e);
      return fileData.content;
    }
  },

  // 2. Standalone HTML / CSS compilation
  generateHtmlCssExport: (presetId, fileData, settings, cssVars) => {
    const preset = window.presetsRegistry[presetId];
    const overlayMarkup = window.exporter.getOverlayMarkup(presetId, fileData.type !== 'svg', fileData.content);
    
    const htmlCode = `<!-- Logo Loader Container -->
<div class="logo-loader-container ${preset.className}">
  ${fileData.type === 'svg' ? fileData.content : `<img src="${fileData.content}" alt="Loader Logo" class="loader-logo" />`}
  ${overlayMarkup}
</div>`;

    const cssCode = `/* Base Layout CSS */
.logo-loader-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 150px;
  height: 150px;
  position: relative;
}

.logo-loader-container svg, 
.logo-loader-container img {
  ${cssVars.trim()}
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  display: block;
  transform-origin: center center;
  transform: scale(var(--logo-scale)) rotate(var(--logo-rotate));
  filter: blur(var(--logo-blur)) drop-shadow(0 0 var(--logo-glow-strength) var(--logo-glow-color));
  
  /* Preset Animation Link */
  animation: ${window.exporter.animationNames[presetId] || 'logo-pulse'} var(--animation-duration) var(--animation-easing) infinite var(--animation-delay);
}

${presetId === 'line-draw' ? `
/* SVG Line Drawing Path settings */
.logo-loader-container svg path,
.logo-loader-container svg rect,
.logo-loader-container svg circle,
.logo-loader-container svg polygon {
  stroke-dasharray: var(--stroke-length, 800);
  stroke-dashoffset: var(--stroke-length, 800);
  animation: logo-line-draw var(--animation-duration) var(--animation-easing) infinite var(--animation-delay);
}
` : ''}

${presetId === 'liquid' ? `
/* Liquid wave styles */
.logo-loader-container .liquid-wave-container {
  position: absolute;
  inset: 0;
  overflow: hidden;
  mask-image: url("data:image/svg+xml;utf8,...");
  -webkit-mask-image: url("data:image/svg+xml;utf8,...");
}

.logo-loader-container .liquid-wave {
  background: var(--liquid-wave-color, #ffffff);
}
` : ''}

/* Keyframes Definitions */
${preset.keyframes}`;

    return `<!-- === HTML SNIPPET === -->\n${htmlCode}\n\n/* === CSS STYLESHEET === */\n${cssCode}`;
  },

  // 3. React Export compiler (supports TypeScript and JavaScript)
  generateReactExport: (presetId, fileData, settings, cssVars, isTypeScript = false) => {
    const preset = window.presetsRegistry[presetId];
    const componentName = `LogoLoader`;

    const backingMarkup = fileData.type === 'svg'
      ? `/* Render direct inline SVG logo */
      <div 
        style={styles.logo}
        dangerouslySetInnerHTML={{ __html: \`${fileData.content.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} 
      />`
      : `/* Render image logo */
      <img 
        src="${fileData.content}" 
        alt="Loader Logo" 
        style={styles.logo} 
      />`;

    // TypeScript Version (.tsx)
    if (isTypeScript) {
      return `import React, { CSSProperties } from 'react';

/**
 * Premium LogoLoader Component (TypeScript)
 * Generated by Logo Loading Animation Studio.
 */
interface LogoLoaderProps {
  className?: string;
  style?: CSSProperties;
}

export const ${componentName}: React.FC<LogoLoaderProps> = ({ className = '', style }) => {
  const styles = {
    container: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '150px',
      height: '150px',
      position: 'relative' as const,
    },
    logo: {
      '--logo-scale': '${settings.scale}',
      '--logo-rotate': '${settings.rotate}deg',
      '--logo-blur': '${settings.blur}px',
      '--logo-glow-color': '${settings.glowColor}',
      '--logo-glow-strength': '${settings.glowStrength}px',
      '--animation-duration': '${settings.duration}s',
      '--animation-delay': '${settings.delay}s',
      '--animation-easing': '${settings.easing}',
      '--liquid-wave-color': '${settings.liquidColor}',
      
      maxWidth: '100%',
      maxHeight: '100%',
      objectFit: 'contain' as const,
      display: 'block',
      transformOrigin: 'center center',
      transform: 'scale(var(--logo-scale)) rotate(var(--logo-rotate))',
      filter: 'blur(var(--logo-blur)) drop-shadow(0 0 var(--logo-glow-strength) var(--logo-glow-color))',
      animation: '${window.exporter.animationNames[presetId] || 'logo-pulse'} var(--animation-duration) var(--animation-easing) infinite var(--animation-delay)',
    } as CSSProperties
  };

  return (
    <div className={\`logo-loader \${preset.className} \${className}\`} style={{ ...styles.container, ...style }}>
      <style>{\`
        ${preset.keyframes.trim()}
        
        ${presetId === 'line-draw' ? `
        .logo-loader svg path,
        .logo-loader svg rect,
        .logo-loader svg circle {
          stroke-dasharray: 800;
          stroke-dashoffset: 800;
          animation: logo-line-draw var(--animation-duration) var(--animation-easing) infinite var(--animation-delay);
        }
        ` : ''}

        ${presetId === 'liquid' ? `
        .logo-loader .liquid-wave {
          background: var(--liquid-wave-color, #ffffff);
        }
        ` : ''}
      \`}</style>
      
      ${backingMarkup}
      <div dangerouslySetInnerHTML={{ __html: \`${window.exporter.getOverlayMarkup(presetId, fileData.type !== 'svg', fileData.content).replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
    </div>
  );
};

export default ${componentName};`;
    }

    // JavaScript Version (.jsx)
    return `import React from 'react';

/**
 * Premium LogoLoader Component (JavaScript)
 * Generated by Logo Loading Animation Studio.
 */
export const ${componentName} = ({ className = '', style = {} }) => {
  const styles = {
    container: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '150px',
      height: '150px',
      position: 'relative',
    },
    logo: {
      '--logo-scale': '${settings.scale}',
      '--logo-rotate': '${settings.rotate}deg',
      '--logo-blur': '${settings.blur}px',
      '--logo-glow-color': '${settings.glowColor}',
      '--logo-glow-strength': '${settings.glowStrength}px',
      '--animation-duration': '${settings.duration}s',
      '--animation-delay': '${settings.delay}s',
      '--animation-easing': '${settings.easing}',
      '--liquid-wave-color': '${settings.liquidColor}',
      
      maxWidth: '100%',
      maxHeight: '100%',
      objectFit: 'contain',
      display: 'block',
      transformOrigin: 'center center',
      transform: 'scale(var(--logo-scale)) rotate(var(--logo-rotate))',
      filter: 'blur(var(--logo-blur)) drop-shadow(0 0 var(--logo-glow-strength) var(--logo-glow-color))',
      animation: '${window.exporter.animationNames[presetId] || 'logo-pulse'} var(--animation-duration) var(--animation-easing) infinite var(--animation-delay)',
    }
  };

  return (
    <div className={\`logo-loader \${preset.className} \${className}\`} style={{ ...styles.container, ...style }}>
      <style>{\`
        ${preset.keyframes.trim()}
        
        ${presetId === 'line-draw' ? `
        .logo-loader svg path,
        .logo-loader svg rect,
        .logo-loader svg circle {
          stroke-dasharray: 800;
          stroke-dashoffset: 800;
          animation: logo-line-draw var(--animation-duration) var(--animation-easing) infinite var(--animation-delay);
        }
        ` : ''}

        ${presetId === 'liquid' ? `
        .logo-loader .liquid-wave {
          background: var(--liquid-wave-color, #ffffff);
        }
        ` : ''}
      \`}</style>
      
      ${backingMarkup}
      <div dangerouslySetInnerHTML={{ __html: \`${window.exporter.getOverlayMarkup(presetId, fileData.type !== 'svg', fileData.content).replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
    </div>
  );
};

export default ${componentName};`;
  },

  copyToClipboard: (text, callback) => {
    navigator.clipboard.writeText(text).then(() => {
      if (typeof callback === 'function') callback(true);
    }).catch(() => {
      if (typeof callback === 'function') callback(false);
    });
  },

  triggerDownload: (filename, content, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 150);
  }
};
