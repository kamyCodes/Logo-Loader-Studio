/**
 * exporter.js
 * Compiles and formats exported code snippets for direct brand use.
 * Supports clean Single SVG files, raw HTML/CSS sheets, and premium React (JSX vs TSX) components.
 */

window.exporter = {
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
    'pendulum-swing': 'pendulum-swing'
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
    
    const htmlCode = `<!-- Logo Loader Container -->
<div class="logo-loader-container">
  ${fileData.type === 'svg' ? fileData.content : `<img src="${fileData.content}" alt="Loader Logo" class="loader-logo" />`}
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
    <div className={\`logo-loader \${className}\`} style={{ ...styles.container, ...style }}>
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
    <div className={\`logo-loader \${className}\`} style={{ ...styles.container, ...style }}>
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
