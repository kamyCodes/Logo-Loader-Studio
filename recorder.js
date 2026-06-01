/**
 * recorder.js
 * Implements high-definition, offline client-side WebM recording for animated loaders.
 * Captures SVG DOM frames, draws them onto an offscreen canvas at 30 FPS,
 * and records a seamless WebM video loop via MediaRecorder API.
 */

window.logoRecorder = {
  isRecording: false,

  recordLoop: (duration, logoRenderer, callback) => {
    if (window.logoRecorder.isRecording) return;
    window.logoRecorder.isRecording = true;

    // 1. Prepare offscreen canvas
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Scale up for high-definition 400x400 export
    const exportSize = 400;
    canvas.width = exportSize;
    canvas.height = exportSize;

    // 2. Setup MediaStream capture at 30 FPS
    const stream = canvas.captureStream(30);
    let options = { mimeType: 'video/webm;codecs=vp9' };
    
    // Fallback if VP9 is not supported
    if (!MediaRecorder.isTypeSupported(options.mimeType)) {
      options = { mimeType: 'video/webm' };
    }

    const recordedChunks = [];
    let mediaRecorder;

    try {
      mediaRecorder = new MediaRecorder(stream, options);
    } catch (e) {
      console.error("MediaRecorder creation failed", e);
      window.logoRecorder.isRecording = false;
      if (typeof callback === 'function') callback({ success: false, error: e.message });
      return;
    }

    mediaRecorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        recordedChunks.push(event.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      window.logoRecorder.isRecording = false;
      if (typeof callback === 'function') callback({ success: true, blob: blob });
    };

    // 3. Start Recording
    mediaRecorder.start();

    // 4. Capture Render Loop frame-by-frame
    const totalFrames = Math.ceil(duration * 30);
    let currentFrame = 0;
    
    // Deep clone the logoRenderer DOM to avoid disrupting the active UI preview
    const clone = logoRenderer.cloneNode(true);
    
    // Force standard inline variables and base positioning for rendering
    clone.style.width = '240px';
    clone.style.height = '240px';
    clone.style.transform = 'none';
    clone.style.filter = 'none';

    // Temporary element to force browser calculations
    const renderBox = document.createElement('div');
    renderBox.style.position = 'absolute';
    renderBox.style.left = '-9999px';
    renderBox.style.top = '-9999px';
    renderBox.style.width = '400px';
    renderBox.style.height = '400px';
    renderBox.style.display = 'flex';
    renderBox.style.alignItems = 'center';
    renderBox.style.justifyContent = 'center';
    renderBox.appendChild(clone);
    document.body.appendChild(renderBox);

    const frameInterval = setInterval(() => {
      if (currentFrame >= totalFrames) {
        clearInterval(frameInterval);
        mediaRecorder.stop();
        document.body.removeChild(renderBox);
        return;
      }

      // Draw background of canvas (pitch black for premium monochrome style)
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, exportSize, exportSize);

      // Serialize DOM tree containing SVG/image to SVG Data URI
      const serialized = new XMLSerializer().serializeToString(renderBox);
      const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">
        <foreignObject width="100%" height="100%">
          <div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            ${serialized}
          </div>
        </foreignObject>
      </svg>`;

      const img = new Image();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);

      img.onload = () => {
        ctx.drawImage(img, 0, 0);
        currentFrame++;
      };
      
      img.onerror = () => {
        // Safe skip on corrupt frame load
        currentFrame++;
      };

    }, 1000 / 30); // 30 FPS interval
  }
};
