'use client';

import { useEffect, useRef } from 'react';

interface Crystal {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  rot: number;
  vRot: number;
  phase: number;
  alpha: number;
}

function drawSnowflake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot: number,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = `rgba(253, 251, 247, ${alpha})`;
  ctx.lineWidth = Math.max(0.9, size * 0.11);
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -size);
    ctx.moveTo(0, -size * 0.55);
    ctx.lineTo(-size * 0.24, -size * 0.76);
    ctx.moveTo(0, -size * 0.55);
    ctx.lineTo(size * 0.24, -size * 0.76);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Branched 6-point crystalline snowflakes drifting on HTML5 Canvas.
 */
export default function ChristmasEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(34, Math.max(18, Math.floor(width / 45)));
    const crystals: Crystal[] = Array.from({ length: count }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: 5 + depth * 7,
        vy: 0.45 + depth * 0.85,
        vx: -0.15 + Math.random() * 0.3,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.012,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + depth * 0.45,
      };
    });

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const c of crystals) {
        c.phase += 0.01;
        c.rot += c.vRot;
        c.y += c.vy;
        c.x += c.vx + Math.sin(c.phase) * 0.35;

        if (c.y > height + 16) {
          c.y = -16;
          c.x = Math.random() * width;
        }
        if (c.x > width + 16) c.x = -16;
        if (c.x < -16) c.x = width + 16;

        drawSnowflake(ctx, c.x, c.y, c.size, c.rot, c.alpha);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
