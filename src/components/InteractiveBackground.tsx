import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  isAccent: boolean;
  phase: number;
}

export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particleCount = Math.min(78, Math.max(38, Math.floor((width * height) / 18000)));
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.28,
      size: 1.6 + Math.random() * 2.6,
      depth: 0.4 + Math.random() * 0.6,
      isAccent: i % 7 === 0,
      phase: Math.random() * Math.PI * 2,
    }));

    const mouse = {
      targetX: width * 0.5,
      targetY: height * 0.4,
      x: width * 0.5,
      y: height * 0.4,
      active: false,
    };

    let lastScrollY = window.scrollY;
    let animationId = 0;
    let time = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const renderFrame = () => {
      time += 0.015;

      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      mouse.x += (mouse.targetX - mouse.x) * 0.09;
      mouse.y += (mouse.targetY - mouse.y) * 0.09;

      ctx.clearRect(0, 0, width, height);

      // 1. Soft ambient spotlight following cursor & gentle breathing idle glow
      const glowRadius = mouse.active ? 340 : 260;
      const radial = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, glowRadius);
      radial.addColorStop(0, mouse.active ? 'rgba(229, 178, 59, 0.14)' : 'rgba(229, 178, 59, 0.07)');
      radial.addColorStop(0.45, 'rgba(229, 178, 59, 0.045)');
      radial.addColorStop(1, 'rgba(6, 6, 8, 0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // 2. Starlight & constellation nodes with scroll parallax and mouse links
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx * p.depth;
          p.y += p.vy * p.depth - scrollDelta * (0.22 * p.depth);
        }

        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;
        if (p.y < -30) p.y = height + 30;
        if (p.y > height + 30) p.y = -30;

        const mdx = mouse.x - p.x;
        const mdy = mouse.y - p.y;
        const mDist = Math.hypot(mdx, mdy);

        if (mouse.active && mDist < 240 && mDist > 1 && !prefersReducedMotion) {
          const pull = (1 - mDist / 240) * 0.38 * p.depth;
          p.x += (mdx / mDist) * pull;
          p.y += (mdy / mDist) * pull;
        }

        const pulse = 0.65 + 0.35 * Math.sin(time * 1.6 + p.phase);
        const nearMouse = mouse.active ? Math.max(0, 1 - mDist / 240) : 0;
        const alpha = (0.28 + nearMouse * 0.45) * pulse * p.depth;

        // Connection lines to mouse pointer
        if (mouse.active && mDist < 210) {
          const lineAlpha = (1 - mDist / 210) * 0.34 * p.depth;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = p.isAccent
            ? `rgba(229, 178, 59, ${lineAlpha})`
            : `rgba(252, 226, 124, ${lineAlpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        // Connection lines between nearby stars/nodes
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const pDist = Math.hypot(p.x - q.x, p.y - q.y);
          if (pDist < 145) {
            const pairAlpha = (1 - pDist / 145) * 0.18 * Math.min(p.depth, q.depth);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(229, 178, 59, ${pairAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Soft blurred halo around each star/square
        const haloSize = p.size * (4 + nearMouse * 2.5);
        const nodeGlow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloSize);
        if (p.isAccent) {
          nodeGlow.addColorStop(0, `rgba(229, 178, 59, ${alpha * 0.95})`);
          nodeGlow.addColorStop(1, 'rgba(229, 178, 59, 0)');
        } else {
          nodeGlow.addColorStop(0, `rgba(252, 226, 124, ${alpha})`);
          nodeGlow.addColorStop(1, 'rgba(229, 178, 59, 0)');
        }
        ctx.fillStyle = nodeGlow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloSize, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = p.isAccent
          ? `rgba(229, 178, 59, ${Math.min(0.8, alpha * 1.4)})`
          : `rgba(252, 226, 124, ${Math.min(0.85, alpha * 1.5)})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none blur-[0.6px]"
    />
  );
}
