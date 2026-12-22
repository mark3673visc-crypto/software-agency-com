import { useEffect, useRef } from "react";

/*
  Animated hero illustration drawn on a <canvas>:
  - glowing network sphere with depth, fresnel rim and light pulses along its edges
  - two tilted orbit rings with moving satellites
  - holographic data panels in the background
  - perspective floor grid with a soft reflection of the sphere
  It leans a little towards the mouse.
*/

const BLUE = a => `rgba(110,180,255,${a})`;
const CYAN = a => `rgba(150,220,255,${a})`;

// A soft round glow, pre-rendered once and stamped many times (much faster than shadows).
function glowSprite(color, size = 64) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.12, color(0.95));
  grd.addColorStop(0.4, color(0.28));
  grd.addColorStop(1, color(0));
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  return c;
}

// Background panels: left edge x, right edge x, [top,bottom] at left, [top,bottom] at right (0..1 of the canvas)
const PANELS = [
  { xl: 0.09, xr: 0.31, l: [0.17, 0.6], r: [0.23, 0.56] },
  { xl: 0.02, xr: 0.19, l: [0.33, 0.78], r: [0.37, 0.73] },
  { xl: 0.69, xr: 0.91, l: [0.23, 0.56], r: [0.17, 0.6] },
  { xl: 0.81, xr: 0.98, l: [0.37, 0.73], r: [0.33, 0.78] },
];

export default function HeroScene() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sprite = glowSprite(BLUE);
    const spriteCyan = glowSprite(CYAN);

    // Offscreen layers: the sphere (drawn once per frame, then reused for its reflection)
    const sphereLayer = document.createElement("canvas");
    const sctx = sphereLayer.getContext("2d");
    const reflLayer = document.createElement("canvas");
    const rctx = reflLayer.getContext("2d");

    /* ---------- Build the sphere ---------- */
    const N = 230;
    const nodes = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = Math.PI * (3 - Math.sqrt(5)) * i;
      // small random jitter makes it look less "perfect"
      const j = 0.035;
      return {
        p: [Math.cos(t) * r + (Math.random() - 0.5) * j, y + (Math.random() - 0.5) * j, Math.sin(t) * r + (Math.random() - 0.5) * j],
        size: Math.random() < 0.12 ? 2.2 : 1, // a few "hub" nodes are bigger
        phase: Math.random() * Math.PI * 2,
      };
    });
    const edges = [];
    const seen = new Set();
    nodes.forEach((a, i) => {
      nodes
        .map((b, j) => [j, (a.p[0] - b.p[0]) ** 2 + (a.p[1] - b.p[1]) ** 2 + (a.p[2] - b.p[2]) ** 2])
        .filter(([j]) => j !== i)
        .sort((x, y) => x[1] - y[1])
        .slice(0, 4)
        .forEach(([j]) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (!seen.has(key)) { seen.add(key); edges.push([i, j]); }
        });
    });
    // light pulses that travel along random edges
    const pulses = Array.from({ length: 18 }, () => ({
      e: Math.floor(Math.random() * edges.length),
      t: Math.random(),
      speed: 0.004 + Math.random() * 0.006,
    }));

    /* ---------- Background data panels ---------- */
    const panelData = PANELS.map(() =>
      Array.from({ length: 9 }, () =>
        Array.from({ length: 12 }, () => (Math.random() < 0.55 ? Math.random() : -1))));
    const dust = Array.from({ length: 80 }, () => ({
      x: Math.random(), y: Math.random(), s: 2 + Math.random() * 4,
      v: 0.00002 + Math.random() * 0.00005, ph: Math.random() * 6.28,
    }));

    let w = 0, h = 0, dpr = 1, raf = 0;
    let angle = 0, mx = 0, my = 0, tmx = 0, tmy = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      for (const c of [canvas, sphereLayer, reflLayer]) { c.width = w * dpr; c.height = h * dpr; }
      for (const c of [ctx, sctx, rctx]) c.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      tmx = (e.clientX - r.left) / r.width - 0.5;
      tmy = (e.clientY - r.top) / r.height - 0.5;
    }
    function onLeave() { tmx = 0; tmy = 0; }

    // point inside a panel quad, u/v in 0..1
    function panelPoint(pn, u, v, shift) {
      const x = (pn.xl + (pn.xr - pn.xl) * u) * w + shift;
      const top = pn.l[0] + (pn.r[0] - pn.l[0]) * u;
      const bot = pn.l[1] + (pn.r[1] - pn.l[1]) * u;
      return [x, (top + (bot - top) * v) * h];
    }

    function drawPanels(time) {
      PANELS.forEach((pn, k) => {
        const shift = -mx * (k % 2 ? 14 : 8);
        const c = [panelPoint(pn, 0, 0, shift), panelPoint(pn, 1, 0, shift), panelPoint(pn, 1, 1, shift), panelPoint(pn, 0, 1, shift)];
        const grd = ctx.createLinearGradient(c[0][0], c[0][1], c[2][0], c[2][1]);
        grd.addColorStop(0, BLUE(0.09));
        grd.addColorStop(1, BLUE(0.015));
        ctx.beginPath();
        c.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        ctx.fillStyle = grd;
        ctx.fill();
        ctx.strokeStyle = CYAN(0.22);
        ctx.lineWidth = 1;
        ctx.stroke();
        // bright top edge
        ctx.beginPath(); ctx.moveTo(...c[0]); ctx.lineTo(...c[1]);
        ctx.strokeStyle = CYAN(0.45); ctx.stroke();

        // rows of data dots / dashes
        const rows = panelData[k];
        rows.forEach((row, ri) => {
          row.forEach((val, ci) => {
            if (val < 0) return;
            const [x, y] = panelPoint(pn, 0.1 + (ci / row.length) * 0.8, 0.14 + (ri / rows.length) * 0.76, shift);
            const a = 0.15 + 0.35 * (0.5 + 0.5 * Math.sin(time * 0.0015 + val * 12 + ri));
            ctx.fillStyle = CYAN(a);
            ctx.fillRect(x, y, val > 0.7 ? 5 : 1.6, 1.6);
          });
        });
      });
    }

    function drawFloor(cx, floorY, R) {
      // perspective grid
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, floorY, w, h - floorY);
      ctx.clip();
      for (let i = -10; i <= 10; i++) {
        const a = 0.12 * (1 - Math.abs(i) / 11);
        ctx.strokeStyle = BLUE(a);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx + i * R * 0.12, floorY);
        ctx.lineTo(cx + i * R * 0.9, h);
        ctx.stroke();
      }
      for (let k = 1; k <= 7; k++) {
        const y = floorY + (h - floorY) * (k / 7) ** 1.8;
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, BLUE(0)); g.addColorStop(0.5, BLUE(0.14)); g.addColorStop(1, BLUE(0));
        ctx.strokeStyle = g;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      ctx.restore();

      // horizon line
      const hl = ctx.createLinearGradient(0, 0, w, 0);
      hl.addColorStop(0, CYAN(0)); hl.addColorStop(0.5, CYAN(0.7)); hl.addColorStop(1, CYAN(0));
      ctx.fillStyle = hl;
      ctx.fillRect(w * 0.06, floorY, w * 0.88, 1);

      // light pool under the sphere
      ctx.save();
      ctx.translate(cx, floorY);
      ctx.scale(1, 0.2);
      const pool = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 1.5);
      pool.addColorStop(0, "rgba(90,160,255,0.55)");
      pool.addColorStop(0.5, "rgba(60,120,255,0.18)");
      pool.addColorStop(1, "rgba(60,120,255,0)");
      ctx.fillStyle = pool;
      ctx.beginPath(); ctx.arc(0, 0, R * 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // An orbit ellipse, split so the back half is drawn behind the sphere and the front half in front.
    function orbit(g, cx, cy, rx, ry, tilt, front, alpha, satT) {
      g.save();
      g.translate(cx, cy);
      g.rotate(tilt);
      g.beginPath();
      if (front) g.ellipse(0, 0, rx, ry, 0, 0, Math.PI);
      else g.ellipse(0, 0, rx, ry, 0, Math.PI, Math.PI * 2);
      g.strokeStyle = CYAN(alpha);
      g.lineWidth = 1.1;
      g.stroke();
      const sx = Math.cos(satT) * rx, sy = Math.sin(satT) * ry;
      if ((sy > 0) === front) {
        g.globalCompositeOperation = "lighter";
        g.drawImage(spriteCyan, sx - 11, sy - 11, 22, 22);
        g.globalCompositeOperation = "source-over";
      }
      g.restore();
    }

    function drawSphere(time, cx, cy, R) {
      const g = sctx;
      g.clearRect(0, 0, w, h);
      const a = angle + mx * 0.9, tilt = 0.32 + my * 0.5;
      const ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(tilt), st = Math.sin(tilt);
      const proj = nodes.map(({ p: [x, y, z] }) => {
        const x1 = x * ca - z * sa, z1 = x * sa + z * ca;
        return [cx + x1 * R, cy + (y * ct - z1 * st) * R, y * st + z1 * ct];
      });
      const sat1 = time * 0.0005, sat2 = -time * 0.00035 + 2;

      // orbits (back halves)
      orbit(g, cx, cy, R * 1.5, R * 0.34, -0.32, false, 0.18, sat1);
      orbit(g, cx, cy, R * 1.28, R * 0.24, 0.42, false, 0.12, sat2);

      // atmosphere glow around the sphere
      const atm = g.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.35);
      atm.addColorStop(0, "rgba(80,150,255,0)");
      atm.addColorStop(0.3, "rgba(90,160,255,0.28)");
      atm.addColorStop(1, "rgba(90,160,255,0)");
      g.fillStyle = atm;
      g.beginPath(); g.arc(cx, cy, R * 1.35, 0, Math.PI * 2); g.fill();

      // glass body: darker in the middle, brighter towards the rim (fresnel)
      const body = g.createRadialGradient(cx - R * 0.2, cy - R * 0.25, R * 0.1, cx, cy, R);
      body.addColorStop(0, "rgba(40,90,210,0.30)");
      body.addColorStop(0.65, "rgba(14,34,110,0.45)");
      body.addColorStop(0.92, "rgba(70,140,255,0.35)");
      body.addColorStop(1, "rgba(150,210,255,0.55)");
      g.fillStyle = body;
      g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();

      // edges: back first (dim), then front (bright)
      for (const pass of [0, 1]) {
        edges.forEach(([i, j]) => {
          const p = proj[i], q = proj[j], d = (p[2] + q[2]) / 2;
          if ((d > 0) !== !!pass) return;
          const k = (d + 1) / 2;
          g.strokeStyle = pass ? CYAN(0.18 + k * 0.5) : BLUE(0.06 + k * 0.12);
          g.lineWidth = pass ? 0.7 + k * 0.6 : 0.6;
          g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke();
        });
      }

      // glowing nodes
      g.globalCompositeOperation = "lighter";
      nodes.forEach((n, i) => {
        const [x, y, z] = proj[i];
        const k = (z + 1) / 2;
        const pulse = 0.7 + 0.3 * Math.sin(time * 0.002 + n.phase);
        const s = (3 + k * 9) * n.size * (z > 0 ? 1 : 0.6);
        g.globalAlpha = (0.15 + k * 0.85) * pulse;
        g.drawImage(sprite, x - s, y - s, s * 2, s * 2);
      });
      // pulses travelling along edges
      pulses.forEach(pl => {
        pl.t += reduce ? 0 : pl.speed;
        if (pl.t > 1) { pl.t = 0; pl.e = Math.floor(Math.random() * edges.length); }
        const [i, j] = edges[pl.e];
        const p = proj[i], q = proj[j];
        const z = p[2] + (q[2] - p[2]) * pl.t;
        if (z < -0.1) return;
        const x = p[0] + (q[0] - p[0]) * pl.t, y = p[1] + (q[1] - p[1]) * pl.t;
        g.globalAlpha = 0.9;
        g.drawImage(spriteCyan, x - 9, y - 9, 18, 18);
      });
      g.globalAlpha = 1;
      g.globalCompositeOperation = "source-over";

      // crisp rim + specular highlight
      g.strokeStyle = CYAN(0.55);
      g.lineWidth = 1.2;
      g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
      const spec = g.createRadialGradient(cx - R * 0.42, cy - R * 0.48, 0, cx - R * 0.42, cy - R * 0.48, R * 0.7);
      spec.addColorStop(0, "rgba(255,255,255,0.16)");
      spec.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = spec;
      g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();

      // orbits (front halves)
      orbit(g, cx, cy, R * 1.5, R * 0.34, -0.32, true, 0.5, sat1);
      orbit(g, cx, cy, R * 1.28, R * 0.24, 0.42, true, 0.32, sat2);
    }

    function frame(time) {
      mx += (tmx - mx) * 0.05;
      my += (tmy - my) * 0.05;
      const cx = w / 2 + mx * 10, cy = h * 0.43, R = Math.min(w, h) * 0.27;
      const floorY = cy + R * 1.42;

      ctx.clearRect(0, 0, w, h);
      drawPanels(time);
      drawFloor(cx, floorY, R);
      drawSphere(time, cx, cy, R);

      // reflection: flip the sphere layer onto the floor and fade it out
      rctx.clearRect(0, 0, w, h);
      rctx.save();
      rctx.translate(0, floorY);
      rctx.scale(1, -0.5);
      rctx.translate(0, -floorY);
      rctx.drawImage(sphereLayer, 0, 0, w, h);
      rctx.restore();
      rctx.globalCompositeOperation = "destination-in";
      const fade = rctx.createLinearGradient(0, floorY, 0, floorY + R * 0.9);
      fade.addColorStop(0, "rgba(0,0,0,0.35)");
      fade.addColorStop(1, "rgba(0,0,0,0)");
      rctx.fillStyle = fade;
      rctx.fillRect(0, floorY, w, h - floorY);
      rctx.fillStyle = "rgba(0,0,0,0)";
      rctx.globalCompositeOperation = "destination-out";
      rctx.fillRect(0, 0, w, floorY);
      rctx.globalCompositeOperation = "source-over";
      ctx.drawImage(reflLayer, 0, 0, w, h);

      ctx.drawImage(sphereLayer, 0, 0, w, h);

      // floating dust
      ctx.globalCompositeOperation = "lighter";
      dust.forEach(d => {
        const y = ((d.y - time * d.v) % 1 + 1) % 1;
        ctx.globalAlpha = 0.25 + 0.35 * Math.sin(time * 0.002 + d.ph) ** 2;
        ctx.drawImage(sprite, d.x * w - d.s / 2, y * h - d.s / 2, d.s, d.s);
      });
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      if (!reduce) { angle += 0.003; raf = requestAnimationFrame(frame); }
    }

    // Resize with the canvas. When motion is reduced there is no animation loop,
    // so draw a single still frame after every size change.
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce && w > 0) frame(performance.now());
    });
    ro.observe(canvas);
    resize();
    const host = canvas.parentElement;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    if (!reduce) raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} role="img" aria-label="Glowing network sphere with orbit rings and holographic data panels, representing artificial intelligence" />;
}
