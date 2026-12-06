/**
 * core/engines/canvas-3d-engine.js
 * Motor 2: Superficies 3D giratorias (z = f(x,y)) y mapas de curvas de nivel 2D
 * sobre HTML5 Canvas sin dependencias pesadas (0 WebGL, 100% portable).
 */

function lerpColor(hexA, hexB, t) {
  const clamp = Math.min(1, Math.max(0, t));
  const pa = parseInt(hexA.slice(1), 16);
  const pb = parseInt(hexB.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) + (((pb >> 16) & 255) - ((pa >> 16) & 255)) * clamp);
  const g = Math.round(((pa >> 8) & 255) + (((pb >> 8) & 255) - ((pa >> 8) & 255)) * clamp);
  const b = Math.round((pa & 255) + ((pb & 255) - (pa & 255)) * clamp);
  return `rgb(${r},${g},${b})`;
}

/**
 * Monta una superficie 3D interactiva giratoria con raton o tactil.
 */
export function mountSurface3D({
  canvas,
  fn,
  xRange = [-2, 2],
  yRange = [-2, 2],
  grid = 22,
  lowColor = '#1e3a8a',
  highColor = '#38bdf8',
  wireColor = 'rgba(255,255,255,0.28)',
  criticalPoints = [],
  axisLabels = ['x', 'y', 'z'],
}) {
  const ctx = canvas.getContext('2d');
  let yaw = -0.68;
  let pitch = 0.56;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let currentFn = fn;
  let currentPts = criticalPoints;

  function project(x, y, z, w, h, scale) {
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);

    const x1 = x * cy - y * sy;
    const y1 = x * sy + y * cy;
    const y2 = y1 * cp - z * sp;
    const z2 = y1 * sp + z * cp;

    const persp = 5.4 / (5.4 + y2 * 0.28);
    return {
      sx: w * 0.5 + x1 * scale * persp,
      sy: h * 0.54 - z2 * scale * persp,
      depth: y2,
    };
  }

  function draw() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(260, rect.width || 460);
    const h = Math.max(260, rect.height || 360);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const [x0, x1] = xRange;
    const [y0, y1] = yRange;
    const nx = grid;
    const ny = grid;

    // Evaluar malla y rango Z
    const raw = [];
    let zMin = Infinity;
    let zMax = -Infinity;
    for (let i = 0; i <= nx; i++) {
      const row = [];
      const x = x0 + ((x1 - x0) * i) / nx;
      for (let j = 0; j <= ny; j++) {
        const y = y0 + ((y1 - y0) * j) / ny;
        const z = currentFn(x, y);
        const zv = Number.isFinite(z) ? z : 0;
        if (zv < zMin) zMin = zv;
        if (zv > zMax) zMax = zv;
        row.push({ x, y, z: zv });
      }
      raw.push(row);
    }
    const zSpan = Math.max(1e-6, zMax - zMin);
    const normX = (x) => ((x - x0) / (x1 - x0) - 0.5) * 2.6;
    const normY = (y) => ((y - y0) / (y1 - y0) - 0.5) * 2.6;
    const normZ = (z) => ((z - zMin) / zSpan - 0.5) * 1.7;

    const scale = Math.min(w, h) * 0.25;
    const pts = raw.map((row) =>
      row.map((p) => {
        const pr = project(normX(p.x), normY(p.y), normZ(p.z), w, h, scale);
        return { ...pr, zn: (p.z - zMin) / zSpan };
      })
    );

    // Ejes base
    const o = project(-1.45, -1.45, -0.95, w, h, scale);
    const axX = project(1.55, -1.45, -0.95, w, h, scale);
    const axY = project(-1.45, 1.55, -0.95, w, h, scale);
    const axZ = project(-1.45, -1.45, 1.15, w, h, scale);

    ctx.strokeStyle = 'rgba(148,163,184,0.45)';
    ctx.lineWidth = 1.2;
    [axX, axY, axZ].forEach((end) => {
      ctx.beginPath();
      ctx.moveTo(o.sx, o.sy);
      ctx.lineTo(end.sx, end.sy);
      ctx.stroke();
    });
    ctx.fillStyle = 'rgba(148,163,184,0.9)';
    ctx.font = '600 12px system-ui, sans-serif';
    ctx.fillText(axisLabels[0], axX.sx + 5, axX.sy + 4);
    ctx.fillText(axisLabels[1], axY.sx + 5, axY.sy + 4);
    ctx.fillText(axisLabels[2], axZ.sx + 5, axZ.sy - 4);

    // Caras ordenadas por profundidad (algoritmo del pintor)
    const quads = [];
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < ny; j++) {
        const a = pts[i][j];
        const b = pts[i + 1][j];
        const c = pts[i + 1][j + 1];
        const d = pts[i][j + 1];
        quads.push({
          a, b, c, d,
          depth: (a.depth + b.depth + c.depth + d.depth) * 0.25,
          zn: (a.zn + b.zn + c.zn + d.zn) * 0.25,
        });
      }
    }
    quads.sort((p, q) => q.depth - p.depth);

    for (const q of quads) {
      ctx.beginPath();
      ctx.moveTo(q.a.sx, q.a.sy);
      ctx.lineTo(q.b.sx, q.b.sy);
      ctx.lineTo(q.c.sx, q.c.sy);
      ctx.lineTo(q.d.sx, q.d.sy);
      ctx.closePath();
      ctx.fillStyle = lerpColor(lowColor, highColor, q.zn);
      ctx.fill();
      ctx.strokeStyle = wireColor;
      ctx.lineWidth = 0.65;
      ctx.stroke();
    }

    // Puntos criticos destacados
    for (const cp of currentPts) {
      const z = currentFn(cp.x, cp.y);
      const pr = project(normX(cp.x), normY(cp.y), normZ(z), w, h, scale);
      ctx.beginPath();
      ctx.arc(pr.sx, pr.sy, 6, 0, Math.PI * 2);
      ctx.fillStyle = cp.color || '#ef4444';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (cp.label) {
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.fillText(cp.label, pr.sx + 10, pr.sy - 6);
      }
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    yaw += (e.clientX - lastX) * 0.01;
    pitch = Math.max(-1.2, Math.min(1.25, pitch + (e.clientY - lastY) * 0.01));
    lastX = e.clientX;
    lastY = e.clientY;
    draw();
  });
  canvas.addEventListener('pointerup', () => { dragging = false; });
  canvas.addEventListener('pointercancel', () => { dragging = false; });

  const ro = new ResizeObserver(() => draw());
  ro.observe(canvas);
  draw();

  return {
    setSurface(newFn, newCriticalPoints = []) {
      currentFn = newFn;
      currentPts = newCriticalPoints;
      draw();
    },
    redraw: draw,
    destroy() { ro.disconnect(); },
  };
}

/**
 * Renderiza un mapa de calor + curva de nivel destacada f(x, y) = level.
 */
export function mountContour2D({
  canvas,
  fn,
  xRange = [0.2, 10],
  yRange = [0.2, 10],
  level = 4,
  lowColor = '#0f172a',
  highColor = '#2563eb',
  contourColor = '#f8fafc',
  axisLabels = ['Bien X', 'Bien Y'],
}) {
  const ctx = canvas.getContext('2d');
  let curLevel = level;
  let curFn = fn;

  function draw() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width || 420));
    const h = Math.max(240, Math.round(rect.height || 320));
    canvas.width = w;
    canvas.height = h;

    const pad = { l: 44, r: 16, t: 16, b: 36 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const [x0, x1] = xRange;
    const [y0, y1] = yRange;

    ctx.clearRect(0, 0, w, h);

    // Muestreo rapido por celdas
    const cols = 72;
    const rows = 56;
    const vals = [];
    let zMin = Infinity;
    let zMax = -Infinity;
    for (let j = 0; j < rows; j++) {
      const y = y1 - ((y1 - y0) * (j + 0.5)) / rows;
      const row = [];
      for (let i = 0; i < cols; i++) {
        const x = x0 + ((x1 - x0) * (i + 0.5)) / cols;
        const v = curFn(x, y);
        if (v < zMin) zMin = v;
        if (v > zMax) zMax = v;
        row.push(v);
      }
      vals.push(row);
    }

    const span = Math.max(1e-6, zMax - zMin);
    const cw = pw / cols;
    const ch = ph / rows;
    const tol = span * 0.025;

    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const v = vals[j][i];
        const nearLevel = Math.abs(v - curLevel) < tol;
        ctx.fillStyle = nearLevel ? contourColor : lerpColor(lowColor, highColor, (v - zMin) / span);
        ctx.fillRect(pad.l + i * cw, pad.t + j * ch, Math.ceil(cw), Math.ceil(ch));
      }
    }

    // Ejes y etiquetas
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(pad.l + pw, pad.t + ph);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = '600 12px system-ui, sans-serif';
    ctx.fillText(axisLabels[0], pad.l + pw - 48, h - 10);
    ctx.fillText(axisLabels[1], 8, pad.t + 12);
  }

  const ro = new ResizeObserver(() => draw());
  ro.observe(canvas);
  draw();

  return {
    setLevel(lvl) { curLevel = lvl; draw(); },
    setFn(newFn) { curFn = newFn; draw(); },
    redraw: draw,
    destroy() { ro.disconnect(); },
  };
}
