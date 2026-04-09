import React, { useEffect, useRef } from "react";
import { motion, useMotionValue } from "framer-motion";

function RasenganCursor() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const followRef = useRef({ x: 0, y: 0 });
  const targetScaleRef = useRef(1);
  const scaleRef = useRef(1);
  const speedBoostTargetRef = useRef(1);
  const speedBoostRef = useRef(1);
  const clickPulseRef = useRef(0);
  const particlesRef = useRef([]);
  const rippleRef = useRef({ radius: 0, alpha: 0, active: false });
  const rafRef = useRef(0);
  const timeRef = useRef(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = 120;
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    mouseRef.current.x = window.innerWidth * 0.5;
    mouseRef.current.y = window.innerHeight * 0.5;
    followRef.current.x = window.innerWidth * 0.5;
    followRef.current.y = window.innerHeight * 0.5;

    const onMouseMove = (event) => {
      mouseRef.current.x = event.clientX;
      mouseRef.current.y = event.clientY;
    };

    const onMouseOver = (event) => {
      if (
        event.target.closest(
          "a, button, input, textarea, [role='button'], .interactive"
        )
      ) {
        targetScaleRef.current = 1.3;
        speedBoostTargetRef.current = 1.4;
      }
    };

    const onMouseOut = (event) => {
      if (
        event.target.closest(
          "a, button, input, textarea, [role='button'], .interactive"
        )
      ) {
        targetScaleRef.current = 1;
        speedBoostTargetRef.current = 1;
      }
    };

    const onMouseDown = () => {
      clickPulseRef.current = 1;
      rippleRef.current = { radius: 8, alpha: 0.8, active: true };
    };

    const drawGlow = (cx, cy, radius, time) => {
      const pulse = 0.25 + 0.2 * Math.sin(time * 2.3);
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.4, cx, cy, radius * 2.2);
      glow.addColorStop(0, `rgba(0, 212, 255, ${0.34 + pulse})`);
      glow.addColorStop(0.6, "rgba(79, 172, 254, 0.22)");
      glow.addColorStop(1, "rgba(0, 212, 255, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 2.2, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawCore = (cx, cy, radius) => {
      const core = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius);
      core.addColorStop(0, "rgba(170, 240, 255, 0.98)");
      core.addColorStop(0.35, "rgba(0, 212, 255, 0.95)");
      core.addColorStop(0.7, "rgba(79, 172, 254, 0.42)");
      core.addColorStop(1, "rgba(0, 212, 255, 0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawSwirlLayers = (cx, cy, radius, time, speedBoost) => {
      const layers = [
        { speed: 1.6, dir: 1, alpha: 0.45, width: 1.3, spread: 0.62 },
        { speed: 2.6, dir: -1, alpha: 0.38, width: 1.1, spread: 0.78 },
        { speed: 0.95, dir: 1, alpha: 0.32, width: 1.55, spread: 0.94 },
        { speed: 2.15, dir: -1, alpha: 0.25, width: 0.95, spread: 1.08 },
      ];

      layers.forEach((layer, li) => {
        const segments = 10;
        const phase = time * layer.speed * layer.dir * speedBoost;
        for (let i = 0; i < segments; i += 1) {
          const angle = phase + (i / segments) * Math.PI * 2;
          const wobble = Math.sin(time * 3.2 + i * 0.85 + li) * (radius * 0.06);
          const r = radius * layer.spread + wobble;
          const arcSpan = 0.6 + Math.sin(time * 2 + i) * 0.18;
          ctx.strokeStyle = `rgba(110, 222, 255, ${layer.alpha})`;
          ctx.lineWidth = layer.width;
          ctx.beginPath();
          ctx.arc(cx, cy, r, angle, angle + arcSpan);
          ctx.stroke();
        }
      });
    };

    const drawTurbulence = (cx, cy, radius, time) => {
      for (let i = 0; i < 16; i += 1) {
        const t = time * 2.8 + i * 0.45;
        const r = radius * (0.12 + (i % 6) * 0.08);
        const px = cx + Math.cos(t) * r * 0.7;
        const py = cy + Math.sin(t * 1.2) * r * 0.7;
        const noise = 0.35 + Math.sin(t * 1.7) * 0.2;
        ctx.fillStyle = `rgba(180, 244, 255, ${0.15 + noise * 0.2})`;
        ctx.beginPath();
        ctx.arc(px, py, 0.65 + (i % 3) * 0.18, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawParticles = (cx, cy, radius) => {
      const particles = particlesRef.current;
      if (particles.length < 15 && Math.random() < 0.55) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.45 + Math.random() * 0.55;
        particles.push({
          x: cx + Math.cos(angle) * radius * 0.65,
          y: cy + Math.sin(angle) * radius * 0.65,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          size: 0.9 + Math.random() * 1.2,
        });
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.life -= 0.05;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(156, 230, 255, ${p.life * 0.55})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawRipple = (cx, cy) => {
      const ripple = rippleRef.current;
      if (!ripple.active) return;

      ripple.radius += 1.8;
      ripple.alpha *= 0.9;

      ctx.strokeStyle = `rgba(120, 223, 255, ${ripple.alpha})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy, ripple.radius, 0, Math.PI * 2);
      ctx.stroke();

      if (ripple.alpha < 0.03) {
        ripple.active = false;
      }
    };

    const animate = () => {
      timeRef.current += 0.016;

      const mouse = mouseRef.current;
      const follow = followRef.current;

      follow.x += (mouse.x - follow.x) * 0.15;
      follow.y += (mouse.y - follow.y) * 0.15;

      scaleRef.current += (targetScaleRef.current - scaleRef.current) * 0.14;
      speedBoostRef.current +=
        (speedBoostTargetRef.current - speedBoostRef.current) * 0.12;
      clickPulseRef.current *= 0.9;

      x.set(follow.x - 45);
      y.set(follow.y - 45);

      const cx = 60;
      const cy = 60;
      const radius = Math.min(
        20,
        Math.max(10, 14 * scaleRef.current + clickPulseRef.current * 4.5)
      );

      ctx.clearRect(0, 0, 120, 120);
      ctx.globalCompositeOperation = "lighter";

      drawGlow(cx, cy, radius, timeRef.current);
      drawCore(cx, cy, radius);
      drawSwirlLayers(cx, cy, radius, timeRef.current, speedBoostRef.current);
      drawTurbulence(cx, cy, radius, timeRef.current);
      drawParticles(cx, cy, radius);
      drawRipple(cx, cy);

      if (clickPulseRef.current > 0.05) {
        ctx.fillStyle = `rgba(175, 244, 255, ${clickPulseRef.current * 0.12})`;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * (1.1 + clickPulseRef.current * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      rafRef.current = window.requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver);
    window.addEventListener("mouseout", onMouseOut);
    window.addEventListener("mousedown", onMouseDown);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("mousedown", onMouseDown);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[120]"
      style={{ x, y }}
    >
      <canvas ref={canvasRef} />
    </motion.div>
  );
}

export default RasenganCursor;
