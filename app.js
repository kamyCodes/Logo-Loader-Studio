/**
 * app.js
 * Main application coordinator for the Logo Loading Animation Studio.
 * Handles timeline scrubbing, zoom features, liquid wave color editing,
 * easing curve visualizer, search queries, and exports hookups.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- APPLICATION STATE ---
  const state = {
    theme: 'dark',
    activePreset: 'pulse',
    activeTab: 'svg',
    file: {
      type: 'svg',
      name: 'starter_logo.svg',
      content: '' // populated on init
    },
    settings: {
      duration: 1.5,
      delay: 0.0,
      easing: 'ease-in-out',
      scale: 1.0,
      rotate: 0,
      blur: 0,
      glowColor: '#ffffff',
      glowStrength: 0,
      liquidColor: '#ffffff' // Dedicated Liquid Horizon wave color
    },
    canvas: {
      grid: true,
      checker: false,
      background: 'dark',
      zoom: 1.0
    },
    raster: {
      bgRemover: true,
      vectorizer: true,
      tolerance: 30
    },
    timeline: {
      isPlaying: true,
      currentTime: 0,
      animationFrameId: null,
      lastTickTime: 0
    },
    rawFile: null, 
    isTypeScript: false
  };

  // --- DOM ELEMENTS SELECTION ---
  const elements = {
    // Header
    themeToggle: document.getElementById('themeToggle'),
    themeToggleIcon: document.getElementById('themeToggleIcon'),
    resetApp: document.getElementById('resetApp'),

    // Upload Files
    dropzone: document.getElementById('dropzone'),
    fileInput: document.getElementById('fileInput'),
    fileMeta: document.getElementById('fileMeta'),
    fileName: document.getElementById('fileName'),
    removeFileBtn: document.getElementById('removeFileBtn'),

    // Sliders
    inputDuration: document.getElementById('inputDuration'),
    inputDelay: document.getElementById('inputDelay'),
    selectEasing: document.getElementById('selectEasing'),
    inputScale: document.getElementById('inputScale'),
    inputRotate: document.getElementById('inputRotate'),
    inputBlur: document.getElementById('inputBlur'),
    inputGlowColor: document.getElementById('inputGlowColor'),
    inputGlowStrength: document.getElementById('inputGlowStrength'),

    // Numeric display values
    valDuration: document.getElementById('valDuration'),
    valDelay: document.getElementById('valDelay'),
    valScale: document.getElementById('valScale'),
    valRotate: document.getElementById('valRotate'),
    valBlur: document.getElementById('valBlur'),
    valGlowColor: document.getElementById('valGlowColor'),
    valGlowStrength: document.getElementById('valGlowStrength'),

    // Viewport
    canvasViewport: document.getElementById('canvasViewport'),
    logoRenderer: document.getElementById('logoRenderer'),
    logoGroundShadow: document.getElementById('logoGroundShadow'),
    logoBoundingBox: document.getElementById('logoBoundingBox'),
    logoSizeLabel: document.getElementById('logoSizeLabel'),
    toggleGrid: document.getElementById('toggleGrid'),
    toggleChecker: document.getElementById('toggleChecker'),
    bgLight: document.getElementById('bgLight'),
    bgDark: document.getElementById('bgDark'),
    
    // Zoom Elements
    btnZoomOut: document.getElementById('btnZoomOut'),
    btnZoomIn: document.getElementById('btnZoomIn'),
    valZoom: document.getElementById('valZoom'),

    // Timeline Scrub elements
    btnPlayPause: document.getElementById('btnPlayPause'),
    iconPlay: document.getElementById('iconPlay'),
    iconPause: document.getElementById('iconPause'),
    timelineScrubber: document.getElementById('timelineScrubber'),
    valTimelineTime: document.getElementById('valTimelineTime'),

    // Code Panels
    tabButtons: document.querySelectorAll('.tab-btn'),
    reactOptions: document.getElementById('reactOptions'),
    toggleTypeScript: document.getElementById('toggleTypeScript'),
    codeOutput: document.getElementById('codeOutput'),
    copyCodeBtn: document.getElementById('copyCodeBtn'),
    downloadBtn: document.getElementById('downloadBtn'),

    // Accordions
    fxHeader: document.getElementById('fxHeader'),

    // Presets Grid & Search
    presetSearch: document.getElementById('presetSearch'),
    presetsGrid: document.getElementById('presetsGrid'),
    presetLineDrawCard: document.getElementById('presetLineDrawCard'),

    // Liquid Horizon Color controls
    liquidControls: document.getElementById('liquidControls'),
    inputLiquidColor: document.getElementById('inputLiquidColor'),
    valLiquidColor: document.getElementById('valLiquidColor'),

    // Easing Curve visualizer
    bezierName: document.getElementById('bezierName'),
    bezierPath: document.getElementById('bezierPath'),
    bezierP1: document.getElementById('bezierP1'),
    bezierP2: document.getElementById('bezierP2')
  };

  // Keep backup pristine references of starter logo content
  const starterSvgMarkup = document.getElementById('starterLogo').outerHTML;

  // --- INITIALIZE APPLICATION ---
  function init() {
    setupEventListeners();
    
    state.file.content = starterSvgMarkup;
    
    renderLogoOnCanvas();
    updateUIFromState();
    switchPreset(state.activePreset);
    updateRendererProperties();
    plotEasingCurveVisualizer();
    
    // Start timeline play loop ticker
    state.timeline.lastTickTime = performance.now();
    startTimelineLoop();
  }

  // --- EVENTS BINDING HANDLERS ---
  function setupEventListeners() {
    // Theme
    elements.themeToggle.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', state.theme);
      elements.themeToggleIcon.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    });

    // Reset settings
    elements.resetApp.addEventListener('click', resetAllAdjustments);

    // Canvas tools
    elements.toggleGrid.addEventListener('click', () => {
      state.canvas.grid = !state.canvas.grid;
      elements.toggleGrid.classList.toggle('active', state.canvas.grid);
      elements.canvasViewport.classList.toggle('grid-overlay', state.canvas.grid);
    });

    elements.toggleChecker.addEventListener('click', () => {
      state.canvas.checker = !state.canvas.checker;
      elements.toggleChecker.classList.toggle('active', state.canvas.checker);
      elements.canvasViewport.classList.toggle('transparent-grid', state.canvas.checker);
    });

    elements.bgLight.addEventListener('click', () => {
      state.canvas.background = 'light';
      elements.bgLight.classList.add('active');
      elements.bgDark.classList.remove('active');
      elements.canvasViewport.classList.add('light-bg');
      elements.canvasViewport.classList.remove('dark-bg');
    });

    elements.bgDark.addEventListener('click', () => {
      state.canvas.background = 'dark';
      elements.bgDark.classList.add('active');
      elements.bgLight.classList.remove('active');
      elements.canvasViewport.classList.add('dark-bg');
      elements.canvasViewport.classList.remove('light-bg');
    });

    // Zoom Click Buttons
    elements.btnZoomIn.addEventListener('click', () => {
      if (state.canvas.zoom < 2.0) {
        state.canvas.zoom += 0.25;
        applyCanvasZoom();
      }
    });

    elements.btnZoomOut.addEventListener('click', () => {
      if (state.canvas.zoom > 0.5) {
        state.canvas.zoom -= 0.25;
        applyCanvasZoom();
      }
    });

    // Timeline Scrub Player Events
    elements.btnPlayPause.addEventListener('click', togglePlayPauseTimeline);
    
    elements.timelineScrubber.addEventListener('input', (e) => {
      pauseTimelinePlayback();
      const percent = parseFloat(e.target.value);
      state.timeline.currentTime = (percent / 100) * state.settings.duration;
      updateTimelinePlayView();
    });

    // Accordion Pane Trigger
    elements.fxHeader.addEventListener('click', () => {
      elements.fxHeader.classList.toggle('active');
    });

    // File Upload dropzone
    elements.dropzone.addEventListener('click', () => elements.fileInput.click());
    elements.fileInput.addEventListener('change', handleFileSelection);

    elements.dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      elements.dropzone.classList.add('dragover');
    });

    elements.dropzone.addEventListener('dragleave', () => {
      elements.dropzone.classList.remove('dragover');
    });

    elements.dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      elements.dropzone.classList.remove('dragover');
      if (e.dataTransfer.files.length > 0) {
        processUploadedFile(e.dataTransfer.files[0]);
      }
    });

    elements.removeFileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      resetToStarterLogo();
    });

    // Slider inputs bindings
    const sliders = [
      { el: elements.inputDuration, key: 'duration', suffix: 's', display: elements.valDuration },
      { el: elements.inputDelay, key: 'delay', suffix: 's', display: elements.valDelay },
      { el: elements.inputScale, key: 'scale', suffix: 'x', display: elements.valScale },
      { el: elements.inputRotate, key: 'rotate', suffix: '°', display: elements.valRotate },
      { el: elements.inputBlur, key: 'blur', suffix: 'px', display: elements.valBlur },
      { el: elements.inputGlowStrength, key: 'glowStrength', suffix: 'px', display: elements.valGlowStrength }
    ];

    sliders.forEach(slider => {
      slider.el.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        state.settings[slider.key] = val;
        slider.display.textContent = val + slider.suffix;
        updateRendererProperties();
        refreshCodeExporter();
        
        if (slider.key === 'duration') {
          updateTimelinePlayView();
        }
      });
    });

    // Easing Dropdown
    elements.selectEasing.addEventListener('change', (e) => {
      state.settings.easing = e.target.value;
      updateRendererProperties();
      plotEasingCurveVisualizer();
      refreshCodeExporter();
      triggerAnimationReset();
    });

    // Glow Outer Color Picker
    elements.inputGlowColor.addEventListener('input', (e) => {
      const color = e.target.value;
      state.settings.glowColor = color;
      elements.valGlowColor.textContent = color.toUpperCase();
      updateRendererProperties();
      refreshCodeExporter();
    });

    // Preset cards grid clicks
    const presetCards = elements.presetsGrid.querySelectorAll('.preset-card');
    presetCards.forEach(card => {
      card.addEventListener('click', () => {
        const presetId = card.getAttribute('data-preset');
        if (presetId === 'line-draw' && state.file.type !== 'svg') return;

        presetCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        switchPreset(presetId);
      });
    });

    // Search query preset cards filter
    elements.presetSearch.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      presetCards.forEach(card => {
        const title = card.querySelector('.preset-title').textContent.toLowerCase();
        const desc = card.querySelector('.preset-desc').textContent.toLowerCase();
        
        if (title.includes(query) || desc.includes(query)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });

    // Export Tabs click navigation
    elements.tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        elements.tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeTab = btn.getAttribute('data-tab');
        
        if (state.activeTab === 'react') {
          elements.reactOptions.classList.remove('hidden');
        } else {
          elements.reactOptions.classList.add('hidden');
        }
        
        // Adapt download/copy actions texts
        if (state.activeTab === 'webm') {
          elements.copyCodeBtn.classList.add('hidden');
          elements.downloadBtn.textContent = 'Record WebM';
          elements.codeOutput.innerHTML = `Ready to record high-definition offline loop!
Click "Record WebM" on the right to serialize your active SVG structure frame-by-frame and record exactly one full cycle (${state.settings.duration} seconds) at 30 FPS.
The finished WebM clip will download automatically when the capture processes are complete.`;
        } else {
          elements.copyCodeBtn.classList.remove('hidden');
          elements.downloadBtn.textContent = 'Export';
          refreshCodeExporter();
        }
      });
    });

    // Exporter Action click handlers
    elements.copyCodeBtn.addEventListener('click', copyExportedCode);
    elements.downloadBtn.addEventListener('click', () => {
      if (state.activeTab === 'webm') {
        recordWebMLoopFile();
      } else {
        downloadExportedFile();
      }
    });

    // React TS Toggle Checkbox
    elements.toggleTypeScript.addEventListener('change', (e) => {
      state.isTypeScript = e.target.checked;
      refreshCodeExporter();
    });

    // Raster Processing Actions
    elements.toggleBgRemover.addEventListener('change', (e) => {
      state.raster.bgRemover = e.target.checked;
      reprocessRasterLogo();
    });

    elements.toggleVectorizer.addEventListener('change', (e) => {
      state.raster.vectorizer = e.target.checked;
      reprocessRasterLogo();
    });

    elements.inputTolerance.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      state.raster.tolerance = val;
      elements.valTolerance.textContent = val;
    });

    elements.inputTolerance.addEventListener('change', () => {
      reprocessRasterLogo();
    });

    // Liquid Horizon wave color picker change
    elements.inputLiquidColor.addEventListener('input', (e) => {
      const color = e.target.value;
      state.settings.liquidColor = color;
      elements.valLiquidColor.textContent = color.toUpperCase();
      updateRendererProperties();
      refreshCodeExporter();
    });
  }

  // --- CANVAS ZOOM ACTION ---
  function applyCanvasZoom() {
    elements.valZoom.textContent = Math.round(state.canvas.zoom * 100) + '%';
    elements.canvasViewport.style.transform = `scale(${state.canvas.zoom})`;
    
    // Update Size metrics label around bounding box
    const rect = elements.logoRenderer.getBoundingClientRect();
    elements.logoSizeLabel.textContent = `${Math.round(rect.width / state.canvas.zoom)} x ${Math.round(rect.height / state.canvas.zoom)} px`;
  }

  // --- TIMELINE CONTROLLING SYSTEM ---
  function startTimelineLoop() {
    function tick(timestamp) {
      if (state.timeline.isPlaying) {
        const delta = (timestamp - state.timeline.lastTickTime) / 1000;
        
        // Loop time boundary constraint
        state.timeline.currentTime += delta;
        if (state.timeline.currentTime >= state.settings.duration) {
          state.timeline.currentTime = 0; // Wrap loop
        }
        
        updateTimelinePlayView();
      }
      state.timeline.lastTickTime = timestamp;
      state.timeline.animationFrameId = requestAnimationFrame(tick);
    }
    state.timeline.animationFrameId = requestAnimationFrame(tick);
  }

  function togglePlayPauseTimeline() {
    if (state.timeline.isPlaying) {
      pauseTimelinePlayback();
    } else {
      resumeTimelinePlayback();
    }
  }

  function pauseTimelinePlayback() {
    state.timeline.isPlaying = false;
    elements.iconPlay.classList.remove('hidden');
    elements.iconPause.classList.add('hidden');
    
    // Seek active CSS styles on pauses
    elements.logoRenderer.style.setProperty('--animation-play-state', 'paused');
    elements.logoRenderer.style.setProperty('--animation-delay', `-${state.timeline.currentTime.toFixed(3)}s`);
    
    // Sync sequential layer delay variables if layers are staggered using clean DOM selector
    const layersNodes = elements.logoRenderer.querySelectorAll('path, rect, circle, polygon, ellipse, line, polyline');
    layersNodes.forEach(node => {
      const delayStyle = node.style.getPropertyValue('--layer-delay') || '0';
      const layerDelay = parseFloat(delayStyle);
      const layerTimeOffset = Math.max(0, state.timeline.currentTime - layerDelay);
      node.style.setProperty('--animation-play-state', 'paused');
      node.style.setProperty('--animation-delay', `-${layerTimeOffset.toFixed(3)}s`);
    });
  }

  function resumeTimelinePlayback() {
    state.timeline.isPlaying = true;
    elements.iconPlay.classList.add('hidden');
    elements.iconPause.classList.remove('hidden');
    state.timeline.lastTickTime = performance.now();
    
    // Clear pauses overrides
    elements.logoRenderer.style.setProperty('--animation-play-state', 'running');
    elements.logoRenderer.style.setProperty('--animation-delay', `${state.settings.delay}s`);
    
    const layersNodes = elements.logoRenderer.querySelectorAll('path, rect, circle, polygon, ellipse, line, polyline');
    layersNodes.forEach(node => {
      node.style.setProperty('--animation-play-state', 'running');
      node.style.removeProperty('--animation-delay');
    });
  }

  function updateTimelinePlayView() {
    const duration = state.settings.duration;
    const progressPercent = (state.timeline.currentTime / duration) * 100;
    
    elements.timelineScrubber.value = progressPercent.toFixed(1);
    elements.valTimelineTime.textContent = `${state.timeline.currentTime.toFixed(2)}s / ${duration.toFixed(1)}s`;
    
    // If timeline is paused, scrub the animation frame using negative delay
    if (!state.timeline.isPlaying) {
      elements.logoRenderer.style.setProperty('--animation-delay', `-${state.timeline.currentTime.toFixed(3)}s`);
      
      const layersNodes = elements.logoRenderer.querySelectorAll('path, rect, circle, polygon, ellipse, line, polyline');
      layersNodes.forEach(node => {
        const delayStyle = node.style.getPropertyValue('--layer-delay') || '0';
        const layerDelay = parseFloat(delayStyle);
        const layerTimeOffset = Math.max(0, state.timeline.currentTime - layerDelay);
        node.style.setProperty('--animation-delay', `-${layerTimeOffset.toFixed(3)}s`);
      });
    }
  }

  // --- EASING BEZIER GRAPH PLOTTER ---
  function plotEasingCurveVisualizer() {
    const val = state.settings.easing;
    let curveStr = "C 42 100, 58 0, 100 0";
    let p1 = { x: 42, y: 100 };
    let p2 = { x: 58, y: 0 };
    let label = "cubic-bezier(0.42, 0, 0.58, 1)";

    if (val === 'linear') {
      curveStr = "L 100 0";
      p1 = { x: 0, y: 100 };
      p2 = { x: 100, y: 0 };
      label = "linear (0, 0, 1, 1)";
    } else if (val === 'ease-in') {
      curveStr = "C 42 100, 100 100, 100 0";
      p1 = { x: 42, y: 100 };
      p2 = { x: 100, y: 0 };
      label = "ease-in (0.42, 0, 1, 1)";
    } else if (val === 'ease-out') {
      curveStr = "C 0 0, 58 0, 100 0";
      p1 = { x: 0, y: 100 };
      p2 = { x: 58, y: 0 };
      label = "ease-out (0, 0, 0.58, 1)";
    } else if (val.startsWith('cubic-bezier')) {
      const coords = val.match(/[\d.]+/g).map(parseFloat);
      if (coords.length === 4) {
        const x1 = Math.round(coords[0] * 100);
        const y1 = Math.round(100 - coords[1] * 100);
        const x2 = Math.round(coords[2] * 100);
        const y2 = Math.round(100 - coords[3] * 100);
        
        curveStr = `C ${x1} ${y1}, ${x2} ${y2}, 100 0`;
        p1 = { x: x1, y: y1 };
        p2 = { x: x2, y: y2 };
        label = val;
      }
    }

    elements.bezierName.textContent = label;
    elements.bezierPath.setAttribute('d', `M 0 100 ${curveStr}`);
    
    // Set control points coordinates
    elements.bezierP1.setAttribute('cx', p1.x);
    elements.bezierP1.setAttribute('cy', p1.y);
    elements.bezierP2.setAttribute('cx', p2.x);
    elements.bezierP2.setAttribute('cy', p2.y);
  }

  // --- RECORD WEBM LOOP ---
  function recordWebMLoopFile() {
    elements.downloadBtn.textContent = "Recording...";
    elements.downloadBtn.disabled = true;

    window.logoRecorder.recordLoop(state.settings.duration, elements.logoRenderer, (res) => {
      elements.downloadBtn.textContent = "Record WebM";
      elements.downloadBtn.disabled = false;

      if (res.success && res.blob) {
        const cleanBaseName = state.file.name.substring(0, state.file.name.lastIndexOf('.')) || 'animated_logo';
        const url = URL.createObjectURL(res.blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${cleanBaseName}_loader.webm`;
        document.body.appendChild(link);
        link.click();
        
        setTimeout(() => {
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }, 150);
      } else {
        alert("WebM Capture failed: " + (res.error || "browser compatibility error"));
      }
    });
  }

  // --- RESET SETTINGS CONTROL ---
  function resetAllAdjustments() {
    state.settings = {
      duration: 1.5,
      delay: 0.0,
      easing: 'ease-in-out',
      scale: 1.0,
      rotate: 0,
      blur: 0,
      glowColor: '#ffffff',
      glowStrength: 0,
      liquidColor: '#ffffff'
    };
    state.canvas.zoom = 1.0;
    
    applyCanvasZoom();
    updateUIFromState();
    updateRendererProperties();
    plotEasingCurveVisualizer();
    switchPreset(state.activePreset);
  }

  // Refreshes widgets
  function updateUIFromState() {
    elements.inputDuration.value = state.settings.duration;
    elements.valDuration.textContent = state.settings.duration + 's';

    elements.inputDelay.value = state.settings.delay;
    elements.valDelay.textContent = state.settings.delay + 's';

    elements.selectEasing.value = state.settings.easing;

    elements.inputScale.value = state.settings.scale;
    elements.valScale.textContent = state.settings.scale + 'x';

    elements.inputRotate.value = state.settings.rotate;
    elements.valRotate.textContent = state.settings.rotate + '°';

    elements.inputBlur.value = state.settings.blur;
    elements.valBlur.textContent = state.settings.blur + 'px';

    elements.inputGlowColor.value = state.settings.glowColor;
    elements.valGlowColor.textContent = state.settings.glowColor.toUpperCase();

    elements.inputGlowStrength.value = state.settings.glowStrength;
    elements.valGlowStrength.textContent = state.settings.glowStrength + 'px';

    // Sync liquid horizon controls
    elements.inputLiquidColor.value = state.settings.liquidColor;
    elements.valLiquidColor.textContent = state.settings.liquidColor.toUpperCase();

    if (state.activePreset === 'liquid') {
      elements.liquidControls.classList.remove('hidden');
    } else {
      elements.liquidControls.classList.add('hidden');
    }

    // Preset options toggling
    if (state.file.type === 'svg') {
      elements.presetLineDrawCard.style.opacity = '1';
      elements.presetLineDrawCard.style.cursor = 'pointer';
      elements.presetLineDrawCard.title = '';
    } else {
      elements.presetLineDrawCard.style.opacity = '0.4';
      elements.presetLineDrawCard.style.cursor = 'not-allowed';
      elements.presetLineDrawCard.title = 'Requires SVG Logo';
      
      if (state.activePreset === 'line-draw') {
        const defaultCard = elements.presetsGrid.querySelector('[data-preset="pulse"]');
        if (defaultCard) defaultCard.click();
      }
    }

    // Toggle Raster Options panel
    if (state.rawFile && state.rawFile.type !== 'svg') {
      elements.rasterOptions.classList.remove('hidden');
    } else {
      elements.rasterOptions.classList.add('hidden');
    }

    elements.toggleBgRemover.checked = state.raster.bgRemover;
    elements.toggleVectorizer.checked = state.raster.vectorizer;
    elements.inputTolerance.value = state.raster.tolerance;
    elements.valTolerance.textContent = state.raster.tolerance;
  }

  // Injects styles variables
  function updateRendererProperties() {
    const s = state.settings;
    const r = elements.logoRenderer;

    r.style.setProperty('--logo-scale', s.scale);
    r.style.setProperty('--logo-rotate', s.rotate + 'deg');
    r.style.setProperty('--logo-blur', s.blur + 'px');
    r.style.setProperty('--logo-glow-color', s.glowColor);
    r.style.setProperty('--logo-glow-strength', s.glowStrength + 'px');

    r.style.setProperty('--animation-duration', s.duration + 's');
    r.style.setProperty('--animation-delay', s.delay + 's');
    r.style.setProperty('--animation-easing', s.easing);
    
    // Pass custom wave liquid color
    r.style.setProperty('--liquid-wave-color', s.liquidColor);

    // Direct background apply to the active wave element for instant previewing
    const waveEl = r.querySelector('.liquid-wave');
    if (waveEl) {
      waveEl.style.background = s.liquidColor;
    }
  }

  function triggerAnimationReset() {
    const currentClass = window.presetsRegistry[state.activePreset].className;
    elements.logoRenderer.classList.remove(currentClass);
    elements.logoRenderer.offsetHeight;
    elements.logoRenderer.classList.add(currentClass);
    resumeTimelinePlayback();
  }

  function switchPreset(presetId) {
    const oldPreset = window.presetsRegistry[state.activePreset];
    const newPreset = window.presetsRegistry[presetId];

    if (!newPreset) return;

    if (typeof oldPreset.cleanup === 'function') {
      oldPreset.cleanup(elements.logoRenderer);
    }
    elements.logoRenderer.classList.remove(oldPreset.className);

    // Dynamic link classes on shadow based on vertical bouncing transitions
    elements.logoGroundShadow.className = 'logo-ground-shadow';
    if (presetId === 'elastic-bounce') {
      elements.logoGroundShadow.classList.add('shadow-bounce');
    } else if (presetId === 'gravity-settle') {
      elements.logoGroundShadow.classList.add('shadow-settle');
    } else if (presetId === 'pendulum-swing') {
      elements.logoGroundShadow.classList.add('shadow-swing');
    } else {
      elements.logoGroundShadow.classList.add('shadow-pulse');
    }

    state.activePreset = presetId;
    elements.logoRenderer.classList.add(newPreset.className);
    
    updateRendererProperties();

    if (typeof newPreset.setup === 'function') {
      newPreset.setup(elements.logoRenderer);
    }

    // Re-apply properties so setup-injected elements (like liquid wave) get styled
    updateRendererProperties();

    triggerAnimationReset();
    updateUIFromState();
    refreshCodeExporter();
  }

  // --- FILES LOADING PIPELINES ---
  function handleFileSelection(e) {
    if (e.target.files.length > 0) {
      processUploadedFile(e.target.files[0]);
    }
  }

  function processUploadedFile(file) {
    const fileType = file.name.split('.').pop().toLowerCase();
    const mimeType = file.type || '';
    const isSvgFile = (fileType === 'svg') || (mimeType === 'image/svg+xml');
    
    if (!['svg', 'png', 'jpg', 'jpeg'].includes(fileType) && !isSvgFile) {
      alert('Unsupported file format. Please upload an SVG, PNG, or JPG logo.');
      return;
    }

    const reader = new FileReader();

    if (isSvgFile) {
      reader.onload = (e) => {
        state.rawFile = null;
        let svgContent = e.target.result;
        
        try {
          const parser = new DOMParser();
          const doc = parser.parseFromString(svgContent, 'image/svg+xml');
          const imgNode = doc.querySelector('image');
          
          if (imgNode && (imgNode.getAttribute('href') || imgNode.getAttribute('xlink:href'))) {
            const imgHref = imgNode.getAttribute('href') || imgNode.getAttribute('xlink:href');
            if (imgHref.startsWith('data:image/')) {
              state.rawFile = {
                type: 'image',
                name: file.name,
                content: imgHref
              };
              reprocessRasterLogo();
              return;
            }
          }
        } catch (err) {}

        state.file = {
          type: 'svg',
          name: file.name,
          content: svgContent
        };
        
        renderLogoOnCanvas();
        updateUIFromState();
        switchPreset(state.activePreset);
      };
      reader.readAsText(file);
    } else {
      reader.onload = (e) => {
        state.rawFile = {
          type: 'image',
          name: file.name,
          content: e.target.result
        };
        reprocessRasterLogo();
      };
      reader.readAsDataURL(file);
    }
  }

  // Canvas processing pipeline for uploaded raster files
  function reprocessRasterLogo() {
    if (!state.rawFile || state.rawFile.type === 'svg') return;

    elements.fileName.textContent = "Processing " + state.rawFile.name + "...";

    const img = new Image();
    img.src = state.rawFile.content;
    
    img.onload = () => {
      let canvas = img;
      if (state.raster.bgRemover) {
        canvas = window.logoTracer.removeBackground(img, state.raster.tolerance);
      }

      if (state.raster.vectorizer) {
        const svgContent = window.logoTracer.vectorize(canvas, state.raster.tolerance);
        state.file = {
          type: 'svg',
          name: state.rawFile.name.replace(/\.[^/.]+$/, "") + ".svg",
          content: svgContent
        };
      } else {
        const dataUrl = canvas instanceof HTMLCanvasElement ? canvas.toDataURL() : state.rawFile.content;
        state.file = {
          type: 'image',
          name: state.rawFile.name,
          content: dataUrl
        };
      }

      renderLogoOnCanvas();
      updateUIFromState();
      switchPreset(state.activePreset);
      
      elements.fileName.textContent = state.file.name;
    };
  }

  function renderLogoOnCanvas() {
    elements.dropzone.classList.add('hidden');
    elements.fileMeta.classList.remove('hidden');
    elements.fileName.textContent = state.file.name;

    elements.logoRenderer.innerHTML = '';

    if (state.file.type === 'svg') {
      try {
        const parser = new DOMParser();
        const doc = parser.parseFromString(state.file.content, 'image/svg+xml');
        const svgEl = doc.querySelector('svg');
        
        if (svgEl) {
          const origWidth = svgEl.getAttribute('width');
          const origHeight = svgEl.getAttribute('height');
          const origViewBox = svgEl.getAttribute('viewBox');

          if (!origViewBox && origWidth && origHeight) {
            const w = parseFloat(origWidth);
            const h = parseFloat(origHeight);
            if (!isNaN(w) && !isNaN(h)) {
              svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
            }
          } else if (!origViewBox) {
            svgEl.setAttribute('viewBox', '0 0 100 100');
          }

          svgEl.setAttribute('width', '100%');
          svgEl.setAttribute('height', '100%');
          elements.logoRenderer.appendChild(svgEl);
        } else {
          elements.logoRenderer.innerHTML = state.file.content;
        }
      } catch (e) {
        elements.logoRenderer.innerHTML = state.file.content;
      }
    } else {
      const img = document.createElement('img');
      img.src = state.file.content;
      img.alt = 'Raster Brand Logo';
      elements.logoRenderer.appendChild(img);
    }
    
    // Recalculate dimensions boundary labels
    setTimeout(() => {
      applyCanvasZoom();
    }, 100);
  }

  function resetToStarterLogo() {
    state.rawFile = null;
    state.file = {
      type: 'svg',
      name: 'starter_logo.svg',
      content: starterSvgMarkup
    };

    elements.fileInput.value = '';
    elements.fileMeta.classList.add('hidden');
    elements.dropzone.classList.remove('hidden');

    renderLogoOnCanvas();
    updateUIFromState();
    switchPreset(state.activePreset);
  }

  // --- EXPORTS MAPPINGS ---
  function refreshCodeExporter() {
    if (state.activeTab === 'webm') return;
    
    const codes = window.exporter.generateCode(state.activePreset, state.file, state.settings, state.isTypeScript);
    
    let renderedCode = '';
    if (state.activeTab === 'svg') {
      renderedCode = codes.svg;
    } else if (state.activeTab === 'html') {
      renderedCode = codes.html;
    } else {
      renderedCode = codes.react;
    }

    elements.codeOutput.textContent = renderedCode;
  }

  function copyExportedCode() {
    const text = elements.codeOutput.textContent;
    window.exporter.copyToClipboard(text, (success) => {
      if (success) {
        const prevText = elements.copyCodeBtn.textContent;
        elements.copyCodeBtn.textContent = 'Copied! ✓';
        elements.copyCodeBtn.classList.add('btn-primary');
        elements.copyCodeBtn.classList.remove('btn-secondary');

        setTimeout(() => {
          elements.copyCodeBtn.textContent = prevText;
          elements.copyCodeBtn.classList.remove('btn-primary');
          elements.copyCodeBtn.classList.add('btn-secondary');
        }, 1500);
      } else {
        alert('Could not copy code automatically. Please select and copy manually.');
      }
    });
  }

  function downloadExportedFile() {
    const codes = window.exporter.generateCode(state.activePreset, state.file, state.settings, state.isTypeScript);
    let content = '';
    let filename = '';
    let mimeType = '';

    const cleanBaseName = state.file.name.substring(0, state.file.name.lastIndexOf('.')) || 'animated_logo';

    if (state.activeTab === 'svg') {
      content = codes.svg;
      filename = `${cleanBaseName}_loader.svg`;
      mimeType = 'image/svg+xml';
    } else if (state.activeTab === 'html') {
      content = codes.html;
      filename = `${cleanBaseName}_loader.html`;
      mimeType = 'text/html';
    } else {
      content = codes.react;
      filename = state.isTypeScript ? `${cleanBaseName}Loader.tsx` : `${cleanBaseName}Loader.jsx`;
      mimeType = 'text/javascript';
    }

    window.exporter.triggerDownload(filename, content, mimeType);
  }

  // Run Coordinator Setup
  init();
});
