import React, { useEffect, useRef } from 'react';

export default function CyberCursor() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -100, y: -100 });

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

    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Particle Trail List
    const particles = [];
    const maxParticles = 40;

    const addParticle = (x, y) => {
      if (particles.length < maxParticles) {
        particles.push({
          x,
          y,
          size: 1 + Math.random() * 2,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          alpha: 1.0,
          color: Math.random() > 0.5 ? '#00f0ff' : '#ff007f',
        });
      }
    };

    // Draw Loop
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Add trail particles from current mouse position
      if (mouse.current.x > 0 && mouse.current.y > 0) {
        if (Math.random() < 0.6) {
          addParticle(mouse.current.x, mouse.current.y);
        }
      }

      // Render & Update Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.025;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw Custom Neon Crosshair/Reticle Cursor
      if (mouse.current.x > 0 && mouse.current.y > 0) {
        ctx.save();
        // Inner glowing dot
        ctx.fillStyle = '#00f0ff';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00f0ff';
        ctx.beginPath();
        ctx.arc(mouse.current.x, mouse.current.y, 3, 0, Math.PI * 2);
        ctx.fill();

        // Outer cyber reticle ring
        ctx.strokeStyle = '#ff007f';
        ctx.lineWidth = 1.5;
        ctx.shadowColor = '#ff007f';
        ctx.beginPath();
        ctx.arc(mouse.current.x, mouse.current.y, 10, 0, Math.PI * 2);
        ctx.stroke();

        // Little HUD ticks on crosshair
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#00f0ff';
        ctx.shadowColor = '#00f0ff';
        
        // North tick
        ctx.beginPath();
        ctx.moveTo(mouse.current.x, mouse.current.y - 10);
        ctx.lineTo(mouse.current.x, mouse.current.y - 14);
        ctx.stroke();

        // South tick
        ctx.beginPath();
        ctx.moveTo(mouse.current.x, mouse.current.y + 10);
        ctx.lineTo(mouse.current.x, mouse.current.y + 14);
        ctx.stroke();

        // West tick
        ctx.beginPath();
        ctx.moveTo(mouse.current.x - 10, mouse.current.y);
        ctx.lineTo(mouse.current.x - 14, mouse.current.y);
        ctx.stroke();

        // East tick
        ctx.beginPath();
        ctx.moveTo(mouse.current.x + 10, mouse.current.y);
        ctx.lineTo(mouse.current.x + 14, mouse.current.y);
        ctx.stroke();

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
