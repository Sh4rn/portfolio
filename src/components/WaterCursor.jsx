import React, { useEffect, useRef } from 'react';

export default function WaterCursor() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -100, y: -100, lastX: -100, lastY: -100 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animationFrameId;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const ripples = [];
    const bubbles = [];

    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      // Spawn a ripple if mouse moves significantly
      const dx = x - mouse.current.lastX;
      const dy = y - mouse.current.lastY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 15) {
        ripples.push({
          x,
          y,
          radius: 2,
          maxRadius: 35 + Math.random() * 25,
          opacity: 0.6,
          speed: 1.5 + Math.random() * 1.5,
        });

        // Spawn a few cursor bubbles
        if (Math.random() < 0.7) {
          bubbles.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 1.2,
            vy: -1 - Math.random() * 1.5,
            radius: 1.5 + Math.random() * 3.5,
            opacity: 0.7,
            life: 1.0,
            decay: 0.015 + Math.random() * 0.015,
          });
        }

        mouse.current.lastX = x;
        mouse.current.lastY = y;
      }

      mouse.current.x = x;
      mouse.current.y = y;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Draw Loop
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Update and Draw ripples (Expanding concentric water rings)
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        r.opacity -= 0.015;

        if (r.opacity <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = r.opacity;
        ctx.strokeStyle = '#00b0ff';
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 4;
        ctx.shadowColor = '#00b0ff';
        
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Secondary outer faint ring
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius * 0.7, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 176, 255, 0.4)';
        ctx.stroke();

        ctx.restore();
      }

      // Update and Draw cursor bubbles (Translucent droplets floating up)
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.life -= b.decay;

        if (b.life <= 0) {
          bubbles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = b.opacity * b.life;
        ctx.strokeStyle = '#00b0ff';
        ctx.lineWidth = 1;
        
        // Draw bubble outline
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Highlight shine
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(b.x - b.radius * 0.3, b.y - b.radius * 0.3, b.radius * 0.15, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-[9999] pointer-events-none block"
    />
  );
}
