import React, { useEffect, useRef } from 'react';

export default function CosmicBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Underwater bubbles setup
    const bubbles = [];
    const bubbleCount = 45;
    for (let i = 0; i < bubbleCount; i++) {
      bubbles.push({
        x: Math.random() * width,
        y: Math.random() * height + height, // start below or randomly
        radius: 2 + Math.random() * 6,
        speed: 0.5 + Math.random() * 1.2,
        wobbleSpeed: 0.01 + Math.random() * 0.02,
        wobbleRange: 1 + Math.random() * 2,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.1 + Math.random() * 0.25,
      });
    }

    // Shifting caustic light rays setup
    const rays = [];
    const rayCount = 6;
    for (let i = 0; i < rayCount; i++) {
      rays.push({
        x: (i * width) / (rayCount - 1),
        width: 150 + Math.random() * 200,
        speed: 0.0005 + Math.random() * 0.001,
        angleOffset: Math.random() * Math.PI * 2,
        color: 'rgba(0, 176, 255, 0.04)',
      });
    }

    // Animation Loop
    const draw = () => {
      // 1. Deep underwater abyss background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#060a17'); // Dark deep blue
      bgGrad.addColorStop(0.5, '#090e21');
      bgGrad.addColorStop(1, '#03050c');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Shifting light rays (Caustics)
      ctx.save();
      rays.forEach((ray) => {
        ray.angleOffset += ray.speed;
        const shiftX = Math.sin(ray.angleOffset) * 60;
        
        const grad = ctx.createLinearGradient(ray.x + shiftX, 0, ray.x + shiftX + ray.width, height);
        grad.addColorStop(0, ray.color);
        grad.addColorStop(0.5, 'rgba(0, 176, 255, 0.01)');
        grad.addColorStop(1, 'rgba(0, 176, 255, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(ray.x + shiftX - ray.width / 2, 0);
        ctx.lineTo(ray.x + shiftX + ray.width / 2, 0);
        ctx.lineTo(ray.x + shiftX + ray.width + 100, height);
        ctx.lineTo(ray.x + shiftX - 100, height);
        ctx.closePath();
        ctx.fill();
      });
      ctx.restore();

      // 3. Render and update rising organic bubbles
      bubbles.forEach((b) => {
        b.y -= b.speed;
        b.phase += b.wobbleSpeed;
        const currentX = b.x + Math.sin(b.phase) * b.wobbleRange;

        // Reset bubble when it floats off screen top
        if (b.y < -30) {
          b.y = height + 30;
          b.x = Math.random() * width;
          b.speed = 0.5 + Math.random() * 1.2;
        }

        ctx.save();
        ctx.globalAlpha = b.opacity;
        ctx.strokeStyle = '#00b0ff';
        ctx.lineWidth = 1.0;

        // Outer bubble ring
        ctx.beginPath();
        ctx.arc(currentX, b.y, b.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Shiny reflection highlight inside bubble
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(currentX - b.radius * 0.3, b.y - b.radius * 0.3, b.radius * 0.15, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-30 pointer-events-none block"
    />
  );
}
