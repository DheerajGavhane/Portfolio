import React, { useEffect, useRef } from "react";

function drawLeafSymbol(ctx, x, y, size, rotation, alpha) {
  const s = size / 30;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.scale(s, s);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  ctx.lineJoin = "miter";

  ctx.beginPath();
  ctx.moveTo(-22, 0);
  ctx.bezierCurveTo(-10, -15, 5, -22, 16, -12);
  ctx.bezierCurveTo(28, -2, 25, 16, 12, 19);
  ctx.bezierCurveTo(-2, 22, -12, 12, -7, 0);
  ctx.bezierCurveTo(-2, -8, 8, -6, 7, 3);
  ctx.bezierCurveTo(6, 8, 2, 6, 0, 4);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-20, 3);
  ctx.lineTo(-12, 6);
  ctx.bezierCurveTo(-5, 15, 4, 25, 17, 26);
  ctx.stroke();

  ctx.restore();
}

function AnimatedBackground() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const createParticle = (w, h, fromBottom = false) => ({
      baseX: Math.random() * w,
      y: fromBottom ? h + Math.random() * 50 : Math.random() * h,
      size: Math.random() * 8 + 8,
      depth: Math.random() * 0.75 + 0.25,
      speed: Math.random() * 0.2 + 0.05,
      offset: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.005,
    });

    const initParticles = (w, h) => {
      particlesRef.current = Array.from({ length: 52 }, () => createParticle(w, h));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = window.innerWidth;
      const h = window.innerHeight;
      sizeRef.current = { w, h, dpr };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particlesRef.current.length === 0) {
        initParticles(w, h);
      } else {
        particlesRef.current = particlesRef.current.map((p) => ({
          ...p,
          baseX: Math.min(Math.max(p.baseX, 0), w),
          y: Math.min(Math.max(p.y, -60), h + 60),
        }));
      }
    };

    const onMouseMove = (e) => {
      mouseTargetRef.current.x = (e.clientX / window.innerWidth - 0.5) * 0.2;
      mouseTargetRef.current.y = (e.clientY / window.innerHeight - 0.5) * 0.2;
    };

    const onMouseLeave = () => {
      mouseTargetRef.current.x = 0;
      mouseTargetRef.current.y = 0;
    };

    const animate = () => {
      const { w, h } = sizeRef.current;
      timeRef.current += 0.006;

      mouseRef.current.x += (mouseTargetRef.current.x - mouseRef.current.x) * 0.02;
      mouseRef.current.y += (mouseTargetRef.current.y - mouseRef.current.y) * 0.02;

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "screen";

      for (let i = 0; i < particlesRef.current.length; i += 1) {
        const p = particlesRef.current[i];
        p.y -= p.speed * p.depth * 2;
        p.rotation += p.rotationSpeed;

        if (p.y < -60) {
          particlesRef.current[i] = createParticle(w, h, true);
          continue;
        }

        const sway = Math.sin(timeRef.current + p.offset) * (20 * p.depth);
        const parallaxX = mouseRef.current.x * (w * 0.12) * p.depth;
        const parallaxY = mouseRef.current.y * (h * 0.12) * p.depth;
        const px = p.baseX + sway + parallaxX;
        const py = p.y + parallaxY;
        const alpha = Math.min(0.25, 0.08 + p.depth * 0.17);

        if (p.depth > 0.72) {
          const glow = ctx.createRadialGradient(px, py, 0, px, py, p.size * 1.35);
          glow.addColorStop(0, `rgba(56,189,248,${alpha * 0.45})`);
          glow.addColorStop(1, "rgba(56,189,248,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(px, py, p.size * 1.35, 0, Math.PI * 2);
          ctx.fill();
        }

        drawLeafSymbol(ctx, px, py, p.size, p.rotation, alpha);
      }

      ctx.globalCompositeOperation = "source-over";
      rafRef.current = window.requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave, { passive: true });

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] via-[#071127] to-[#020617]" />
      <div className="absolute inset-0 blur-[0.8px]">
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>
    </div>
  );
}

export default AnimatedBackground;
