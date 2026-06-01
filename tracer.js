/**
 * tracer.js
 * Implements client-side background removal (color keying)
 * and a Moore-Neighbor boundary contour tracer that converts rasters to vector SVGs
 * while fully preserving the original pixel colors of each traced shape.
 */

window.logoTracer = {
  // 1. Remove background by sampling corner color (color-keying)
  removeBackground: (imgElement, tolerance = 30) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Maintain native dimensions
    canvas.width = imgElement.naturalWidth || imgElement.width || 160;
    canvas.height = imgElement.naturalHeight || imgElement.height || 160;
    
    ctx.drawImage(imgElement, 0, 0);
    
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;
    
    // Sample background color from top-left pixel (0, 0)
    const bgR = data[0];
    const bgG = data[1];
    const bgB = data[2];
    const bgA = data[3];

    // If already transparent in the corner, background may already be removed
    if (bgA < 10) return canvas;

    // Euclidean distance boundary check
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];
      
      const distance = Math.sqrt(
        Math.pow(r - bgR, 2) +
        Math.pow(g - bgG, 2) +
        Math.pow(b - bgB, 2)
      );
      
      if (distance <= tolerance) {
        data[i + 3] = 0; // Key out alpha channel
      }
    }
    
    ctx.putImageData(imgData, 0, 0);
    return canvas;
  },

  // 2. Vectorize image boundaries to SVG (Moore-Neighbor Contour Tracing with original colors retention)
  vectorize: (canvas, tolerance = 30) => {
    let imgCanvas = canvas;
    if (!(canvas instanceof HTMLCanvasElement)) {
      imgCanvas = document.createElement('canvas');
      imgCanvas.width = canvas.naturalWidth || canvas.width || 160;
      imgCanvas.height = canvas.naturalHeight || canvas.height || 160;
      const imgCtx = imgCanvas.getContext('2d');
      imgCtx.drawImage(canvas, 0, 0);
    }

    // Add border padding to guarantee outline loops complete cleanly
    const pad = 4;
    const width = imgCanvas.width + pad * 2;
    const height = imgCanvas.height + pad * 2;
    
    const paddedCanvas = document.createElement('canvas');
    paddedCanvas.width = width;
    paddedCanvas.height = height;
    const paddedCtx = paddedCanvas.getContext('2d');
    paddedCtx.drawImage(imgCanvas, pad, pad);
    
    const imgData = paddedCtx.getImageData(0, 0, width, height);
    const data = imgData.data;

    // Determine the background reference color from a corner coordinate
    const cornerIdx = (pad * width + pad) * 4;
    const bgR = data[cornerIdx];
    const bgG = data[cornerIdx + 1];
    const bgB = data[cornerIdx + 2];
    const bgA = data[cornerIdx + 3];

    // Classify solid foreground vs transparent/background pixels
    const solid = Array(width).fill().map(() => Array(height).fill(false));
    const visited = Array(width).fill().map(() => Array(height).fill(false));

    for (let x = 0; x < width; x++) {
      for (let y = 0; y < height; y++) {
        if (x < pad || x >= width - pad || y < pad || y >= height - pad) {
          solid[x][y] = false;
          continue;
        }

        const idx = (y * width + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const alpha = data[idx + 3];

        const colorDiff = Math.sqrt(
          Math.pow(r - bgR, 2) +
          Math.pow(g - bgG, 2) +
          Math.pow(b - bgB, 2)
        );

        const isBg = (bgA > 10) ? (colorDiff <= tolerance) : (alpha < 50);
        solid[x][y] = !isBg && (alpha >= 50);
      }
    }

    const contours = [];

    // Moore-Neighbor scanning loops
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        if (solid[x][y] && !visited[x][y]) {
          if (!solid[x-1][y] || !solid[x+1][y] || !solid[x][y-1] || !solid[x][y+1]) {
            const contour = traceContour(x, y, solid, visited, width, height);
            if (contour && contour.length > 3) {
              // Sample original color from the start pixel
              const startIdx = (y * width + x) * 4;
              const r = data[startIdx];
              const g = data[startIdx + 1];
              const b = data[startIdx + 2];
              // Convert to hex color format
              const hexColor = "#" + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
              
              contours.push({
                points: contour,
                color: hexColor
              });
            }
          }
        }
      }
    }

    return buildSvgFromContours(contours, width, height);
  }
};

// Moore-Neighbor boundary tracing algorithm
function traceContour(startX, startY, solid, visited, width, height) {
  const contour = [];
  let currX = startX;
  let currY = startY;

  const dx = [0, 1, 1, 1, 0, -1, -1, -1];
  const dy = [-1, -1, 0, 1, 1, 1, 0, -1];

  let enterDir = 0;
  let px = currX;
  let py = currY;
  
  const maxSteps = width * height;
  let steps = 0;

  contour.push({ x: currX, y: currY });
  visited[currX][currY] = true;

  while (steps < maxSteps) {
    steps++;
    let found = false;

    let searchStart = (enterDir + 5) % 8;
    for (let i = 0; i < 8; i++) {
      const dir = (searchStart + i) % 8;
      const nx = currX + dx[dir];
      const ny = currY + dy[dir];

      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        if (solid[nx][ny]) {
          px = currX;
          py = currY;
          currX = nx;
          currY = ny;
          enterDir = dir;
          found = true;
          break;
        }
      }
    }

    if (!found) break;

    visited[currX][currY] = true;
    contour.push({ x: currX, y: currY });

    if (currX === startX && currY === startY) {
      break;
    }
  }

  return contour;
}

// Convert coordinates into SVG path d-attributes retaining individual path hex colors
function buildSvgFromContours(contours, width, height) {
  let pathMarkup = '';

  contours.forEach((c) => {
    const simplified = simplifyPath(c.points, 1.2);
    if (simplified.length < 3) return;

    let pathD = `M ${simplified[0].x} ${simplified[0].y}`;
    for (let i = 1; i < simplified.length; i++) {
      pathD += ` L ${simplified[i].x} ${simplified[i].y}`;
    }
    pathD += ' Z';
    
    pathMarkup += `\n  <path d="${pathD}" fill="${c.color}" />`;
  });

  // Default Fallback
  if (!pathMarkup) {
    pathMarkup = `\n  <rect x="20" y="20" width="${width-40}" height="${height-40}" rx="10" fill="#ffffff" />`;
  }

  // Wrap in SVG with original color fills
  return `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <g fill-rule="evenodd">${pathMarkup}
  </g>
</svg>`;
}

// Non-recursive path simplification
function simplifyPath(points, minDistance = 1.5) {
  if (points.length <= 2) return points;

  const result = [points[0]];
  let lastPt = points[0];

  for (let i = 1; i < points.length - 1; i++) {
    const pt = points[i];
    const dist = Math.sqrt(
      Math.pow(pt.x - lastPt.x, 2) + 
      Math.pow(pt.y - lastPt.y, 2)
    );
    
    if (dist >= minDistance) {
      result.push(pt);
      lastPt = pt;
    }
  }

  result.push(points[points.length - 1]);
  return result;
}
