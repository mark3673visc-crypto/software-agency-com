import { useEffect, useRef } from "react";

// Animated 3D network sphere drawn on a <canvas>. It follows the mouse a little.
export default function Sphere() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Spread points evenly over a sphere (Fibonacci sphere)
    const N = 140;
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = Math.PI * (3 - Math.sqrt(5)) * i;
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    });
    // Connect each point to its 3 nearest neighbours
    const edges = [];
    pts.forEach((p, i) => {
      pts.map((q, j) => [j, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2])
        .filter(([j]) => j > i).sort((a, b) => a[1] - b[1]).slice(0, 3)
        .forEach(([j]) => edges.push([i, j]));
    });
    const sparks = Array.from({ length: 60 }, () => [Math.random(), Math.random(), Math.random() * 0.6 + 0.2]);

    let w = 0, h = 0, angle = 0, mouseX = 0, mouseY = 0, raf = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      mouseX = (e.clientX - r.left) / r.width - 0.5;
      mouseY = (e.clientY - r.top) / r.height - 0.5;
    }

    function frame(time) {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h * 0.48, R = Math.min(w, h) * 0.34;
      const a = angle + mouseX * 0.8, tilt = 0.35 + mouseY * 0.5;
      const ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(tilt), st = Math.sin(tilt);
      const proj = pts.map(([x, y, z]) => {
        const x1 = x * ca - z * sa, z1 = x * sa + z * ca;
        return [cx + x1 * R, cy + (y * ct - z1 * st) * R, y * st + z1 * ct];
      });

      sparks.forEach(s => {
        const sy = (((s[1] - time * 0.00002 * s[2]) % 1) + 1) % 1;
        ctx.fillStyle = `rgba(140,190,255,${0.25 * s[2]})`;
        ctx.fillRect(s[0] * w, sy * h, 1.5, 1.5);
      });

      const g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.35);
      g.addColorStop(0, "rgba(60,120,255,0.28)");
      g.addColorStop(1, "rgba(60,120,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = "rgba(150,200,255,0.35)";
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.02, 0, Math.PI * 2); ctx.stroke();

      edges.forEach(([i, j]) => {
        const p = proj[i], q = proj[j], depth = (p[2] + q[2]) / 2;
        ctx.strokeStyle = `rgba(120,180,255,${0.12 + (depth + 1) * 0.22})`;
        ctx.lineWidth = 0.6 + (depth + 1) * 0.4;
        ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
      });

      proj.forEach(([x, y, z], i) => {
        const k = (z + 1) / 2, pulse = 0.6 + 0.4 * Math.sin(time * 0.002 + i);
        ctx.fillStyle = `rgba(${190 + 60 * k},${220 + 30 * k},255,${0.25 + k * 0.75 * pulse})`;
        ctx.beginPath(); ctx.arc(x, y, 0.8 + k * 2.2, 0, Math.PI * 2); ctx.fill();
      });

      const fl = ctx.createLinearGradient(0, 0, w, 0);
      fl.addColorStop(0, "rgba(120,180,255,0)");
      fl.addColorStop(0.5, "rgba(120,180,255,0.45)");
      fl.addColorStop(1, "rgba(120,180,255,0)");
      ctx.fillStyle = fl;
      ctx.fillRect(w * 0.1, cy + R * 1.18, w * 0.8, 1);

      if (!reduce) { angle += 0.0035; raf = requestAnimationFrame(frame); }
    }

    resize();
    window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.parentElement?.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} role="img" aria-label="Animated network sphere representing artificial intelligence" />;
}
