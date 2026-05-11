"use client";
import { useEffect, useRef } from "react";

export default function DynamicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    type Particle = {
      x: number;
      y: number;
      r: number;
      dx: number;
      dy: number;
      alpha: number;
      coral: boolean;
      phase: number;
      speed: number;
    };
    let W: number, H: number, particles: Particle[] = [];
    function resize() {
      if (!canvas) return;
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
    }
    resize();
    window.addEventListener("resize", resize);
    function createParticle(): Particle {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        r: 2 + Math.random() * 5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: 0.04 + Math.random() * 0.12,
        coral: Math.random() > 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.005 + Math.random() * 0.01,
      };
    }
    particles = [];
    for (let i = 0; i < 80; i++) particles.push(createParticle());
    function drawCircle(p: Particle, t: number) {
      if (!ctx) return;
      const pulse = 1 + 0.15 * Math.sin(p.phase + t * p.speed);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2);
      ctx.fillStyle = p.coral
        ? `rgba(224,92,47,${p.alpha})`
        : `rgba(14,138,105,${p.alpha * 0.7})`;
      ctx.fill();
    }
    let frame = 0;
    function animate() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      frame++;
      particles.forEach((p: Particle) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < -20) p.x = W + 20;
        if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20;
        if (p.y > H + 20) p.y = -20;
        drawCircle(p, frame);
      });
      ctx.lineWidth = 0.4;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(224,92,47,${0.06 * (1 - dist / 120)})`;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    }
    animate();
    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      id="canvas-bg"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
        opacity: 0.55,
      }}
      width={typeof window !== "undefined" ? window.innerWidth : 1920}
      height={typeof window !== "undefined" ? window.innerHeight : 1080}
    />
  );
}
