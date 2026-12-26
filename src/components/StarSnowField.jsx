import { useEffect, useRef } from "react";
import useUiStore from "../store/useUiStore";

function StarSnowField({ className = "z-0 opacity-90", count = 72 }) {
  const canvasRef = useRef(null);
  const theme = useUiStore((s) => s.theme);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;

    const stars = [];
    const flakes = [];

    const createParticle = (h, randomY = true) => ({
      x: Math.random(),
      y: randomY ? Math.random() * h : -12,
      r: 0.9 + Math.random() * 1.9,
      speedY: 0.35 + Math.random() * 0.95,
      drift: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.6,
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.max(24, Math.floor(count * 0.45));
      const flakeCount = Math.max(28, count - starCount);

      if (stars.length === 0) {
        for (let i = 0; i < starCount; i += 1) {
          stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 0.6 + Math.random() * 1.35,
            baseAlpha: 0.2 + Math.random() * 0.55,
            twinkleSpeed: 0.008 + Math.random() * 0.015,
            phase: Math.random() * Math.PI * 2,
          });
        }
      } else {
        stars.forEach((s) => {
          s.x = Math.min(s.x, width);
          s.y = Math.min(s.y, height);
        });
      }

      if (flakes.length === 0) {
        for (let i = 0; i < flakeCount; i += 1) {
          flakes.push(createParticle(height, true));
        }
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const isLight = theme === "light";
    const starRgb = isLight ? "109, 40, 217" : "226, 232, 240";
    const snowRgb = isLight ? "71, 85, 105" : "255, 255, 255";

    let tick = 0;

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const alpha = s.baseAlpha * (0.65 + 0.35 * Math.sin(tick * s.twinkleSpeed + s.phase));
        ctx.fillStyle = `rgba(${starRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY;
        const sway = Math.sin(tick * 0.018 + f.phase) * 0.45 + f.drift;
        const px = (((f.x * width + sway * 18) % width) + width) % width;

        if (f.y > height + 12) {
          flakes[i] = createParticle(height, false);
          continue;
        }

        ctx.fillStyle = `rgba(${snowRgb}, ${f.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [count, theme]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`starfield-canvas ${className}`} />;
}

export default StarSnowField;