import { useEffect, useRef } from 'react';

interface Blob {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  phase: number;
  speed: number;
}

export default function LiquidBlobs() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const blobsRef = useRef<Blob[]>([]);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const resizeObserver = new MutationObserver(resize);
    resizeObserver.observe(document.body, { childList: true, subtree: true });

    const colors = [
      'rgba(124, 58, 237, 0.12)',
      'rgba(167, 139, 250, 0.10)',
      'rgba(139, 92, 246, 0.11)',
      'rgba(196, 181, 253, 0.08)',
      'rgba(244, 114, 182, 0.07)',
      'rgba(99, 102, 241, 0.09)',
    ];

    const numBlobs = 12;
    const blobs: Blob[] = [];
    for (let i = 0; i < numBlobs; i++) {
      const baseRadius = 80 + Math.random() * 200;
      blobs.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: baseRadius,
        baseRadius,
        color: colors[i % colors.length],
        phase: Math.random() * Math.PI * 2,
        speed: 0.3 + Math.random() * 0.5,
      });
    }
    blobsRef.current = blobs;

    const handlePointer = (e: MouseEvent | TouchEvent) => {
      const point = 'touches' in e ? e.touches[0] : e;
      if (point) {
        mouseRef.current = {
          x: point.clientX,
          y: point.clientY + window.scrollY,
        };
      }
    };

    const handleTouchEnd = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    window.addEventListener('mousemove', handlePointer, { passive: true });
    window.addEventListener('touchmove', handlePointer, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    let time = 0;
    const animate = () => {
      time += 0.016;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const blob of blobs) {
        const dx = blob.x - mouseRef.current.x;
        const dy = blob.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const repelRadius = 300;

        if (dist < repelRadius && dist > 0) {
          const force = (1 - dist / repelRadius) * 4;
          blob.vx += (dx / dist) * force;
          blob.vy += (dy / dist) * force;
        }

        blob.vx *= 0.97;
        blob.vy *= 0.97;
        blob.x += blob.vx * blob.speed;
        blob.y += blob.vy * blob.speed;

        blob.radius = blob.baseRadius + Math.sin(time * 0.8 + blob.phase) * 20;

        if (blob.x < -blob.radius) blob.x = canvas.width + blob.radius;
        if (blob.x > canvas.width + blob.radius) blob.x = -blob.radius;
        if (blob.y < -blob.radius) blob.y = canvas.height + blob.radius;
        if (blob.y > canvas.height + blob.radius) blob.y = -blob.radius;

        const gradient = ctx.createRadialGradient(
          blob.x, blob.y, 0,
          blob.x, blob.y, blob.radius
        );
        gradient.addColorStop(0, blob.color);
        gradient.addColorStop(0.6, blob.color.replace(/[\d.]+\)$/, '0.04)'));
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.fillStyle = gradient;

        const segments = 64;
        for (let i = 0; i <= segments; i++) {
          const angle = (i / segments) * Math.PI * 2;
          const wobble = Math.sin(angle * 3 + time * 1.5 + blob.phase) * 15 +
                         Math.sin(angle * 5 + time * 0.8 + blob.phase * 2) * 8;
          const r = blob.radius + wobble;
          const px = blob.x + Math.cos(angle) * r;
          const py = blob.y + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointer);
      window.removeEventListener('touchmove', handlePointer);
      window.removeEventListener('touchend', handleTouchEnd);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
