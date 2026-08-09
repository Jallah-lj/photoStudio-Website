'use client';

import React, { useEffect, useRef, useState } from 'react';

interface FlameParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  life: number;
  maxLife: number;
  colorType: 'hot' | 'amber' | 'crimson' | 'spark';
}

export function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorText, setCursorText] = useState<string | null>(null);

  useEffect(() => {
    // Check if on touch device or reduced motion
    if (typeof window === 'undefined') return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || isReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // Mouse & Scroll State
    let mouseX = -100;
    let mouseY = -100;
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;

    let isScrolling = false;
    let scrollIntensity = 0;
    let scrollTimeout: NodeJS.Timeout;
    let isMouseDown = false;

    const particles: FlameParticle[] = [];
    const maxParticles = 180;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (mouseX === -100) {
        mouseX = targetX;
        mouseY = targetY;
        ringX = targetX;
        ringY = targetY;
      }

      // Check hover state
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest('a, button, input, select, textarea, [role="button"], .cursor-pointer');
        const customCursorTarget = target.closest('[data-cursor]') as HTMLElement | null;

        if (customCursorTarget) {
          setCursorText(customCursorTarget.getAttribute('data-cursor'));
          setIsHovered(true);
        } else if (interactive) {
          setIsHovered(true);
          setCursorText(null);
        } else {
          setIsHovered(false);
          setCursorText(null);
        }
      }
    };

    const onMouseDown = () => {
      isMouseDown = true;
      setIsClicking(true);
      // Spawn burst of fire sparks on click
      if (mouseX > 0 && mouseY > 0) {
        for (let i = 0; i < 20; i++) {
          const angle = Math.random() * Math.PI * 2;
          const spd = Math.random() * 4 + 1.5;
          particles.push({
            x: mouseX,
            y: mouseY,
            vx: Math.cos(angle) * spd,
            vy: Math.sin(angle) * spd - 1,
            radius: 2 + Math.random() * 3,
            baseRadius: 2 + Math.random() * 3,
            life: 0,
            maxLife: 20 + Math.random() * 20,
            colorType: 'spark',
          });
        }
      }
    };

    const onMouseUp = () => {
      isMouseDown = false;
      setIsClicking(false);
    };

    const onScroll = () => {
      isScrolling = true;
      scrollIntensity = Math.min(scrollIntensity + 1.5, 6);
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isScrolling = false;
      }, 150);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Spawn Flame Particle Helper
    function spawnFlame(x: number, y: number, isBoost: boolean) {
      if (particles.length >= maxParticles) return;

      const angle = (Math.random() - 0.5) * 1.8;
      const speed = isBoost ? 2.5 + Math.random() * 3 : 1 + Math.random() * 1.8;

      const colors: ('hot' | 'amber' | 'crimson' | 'spark')[] = ['hot', 'amber', 'amber', 'crimson', 'spark'];
      const chosenColor = colors[Math.floor(Math.random() * colors.length)];

      const baseRad = isBoost
        ? 8 + Math.random() * 14
        : isMouseDown
        ? 10 + Math.random() * 12
        : 4 + Math.random() * 8;

      const maxL = isBoost ? 22 + Math.random() * 22 : 16 + Math.random() * 18;

      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: Math.sin(angle) * speed * (Math.random() * 0.7 + 0.3),
        vy: -Math.abs(Math.cos(angle) * speed) - (isBoost ? 2.5 : 0.8),
        radius: baseRad,
        baseRadius: baseRad,
        life: 0,
        maxLife: maxL,
        colorType: chosenColor,
      });
    }

    // Animation Loop
    let animationId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth lerp to mouse target
      mouseX += (targetX - mouseX) * 0.55;
      mouseY += (targetY - mouseY) * 0.55;

      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;

      // Decay scroll intensity smoothly
      if (!isScrolling && scrollIntensity > 0) {
        scrollIntensity = Math.max(0, scrollIntensity - 0.08);
      }

      // Spawning on mouse movement or scrolling
      if (mouseX > 0 && mouseY > 0) {
        if (isScrolling || scrollIntensity > 0.4) {
          // Intense real fire when scrolling!
          const count = Math.min(8, Math.floor(3 + scrollIntensity * 2));
          for (let i = 0; i < count; i++) {
            spawnFlame(mouseX, mouseY, true);
          }
        } else {
          // Subtle gentle flame trails on move
          spawnFlame(mouseX, mouseY, false);
        }
      }

      // Lighter composite mode for vibrant fire combustion glow
      ctx.globalCompositeOperation = 'lighter';

      // Update & Draw Flame Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        // Upward buoyancy & natural atmospheric jitter
        p.vy -= 0.05;
        p.vx += (Math.random() - 0.5) * 0.25;

        const progress = p.life / p.maxLife;
        p.radius = p.baseRadius * (1 - progress * 0.85);

        if (p.life >= p.maxLife || p.radius <= 0.4) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = Math.max(0, 1 - progress);

        let colStart = 'rgba(255, 255, 230, ';
        let colMid = 'rgba(255, 170, 0, ';
        let colEnd = 'rgba(220, 40, 0, 0)';

        if (p.colorType === 'hot') {
          colStart = 'rgba(255, 255, 255, ';
          colMid = 'rgba(255, 210, 80, ';
          colEnd = 'rgba(255, 120, 0, 0)';
        } else if (p.colorType === 'spark') {
          colStart = 'rgba(255, 240, 160, ';
          colMid = 'rgba(255, 150, 0, ';
          colEnd = 'rgba(180, 20, 0, 0)';
        } else if (p.colorType === 'crimson') {
          colStart = 'rgba(255, 130, 0, ';
          colMid = 'rgba(220, 30, 0, ';
          colEnd = 'rgba(90, 0, 0, 0)';
        }

        const rad = Math.max(1, p.radius);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
        grad.addColorStop(0, `${colStart}${alpha})`);
        grad.addColorStop(0.4, `${colMid}${alpha * 0.8})`);
        grad.addColorStop(1, colEnd);

        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Reset blend mode
      ctx.globalCompositeOperation = 'source-over';

      // Draw Outer Trailing Follower Ring
      if (ringX > 0 && ringY > 0) {
        ctx.save();
        ctx.beginPath();
        const ringRad = isScrolling ? 22 : isMouseDown ? 12 : 16;
        ctx.arc(ringX, ringY, ringRad, 0, Math.PI * 2);
        ctx.strokeStyle = isScrolling ? '#FFB300' : 'rgba(198, 166, 107, 0.5)';
        ctx.lineWidth = isScrolling ? 1.5 : 1;
        if (isScrolling) {
          ctx.shadowColor = '#FF7700';
          ctx.shadowBlur = 10;
        }
        ctx.stroke();
        ctx.restore();
      }

      // Draw Inner Precision Focal Point
      if (mouseX > 0 && mouseY > 0) {
        ctx.save();
        ctx.beginPath();
        const dotRad = isScrolling ? 3 : 2;
        ctx.arc(mouseX, mouseY, dotRad, 0, Math.PI * 2);
        ctx.fillStyle = isScrolling ? '#FFF5B8' : '#C6A66B';
        ctx.shadowColor = '#FF7700';
        ctx.shadowBlur = isScrolling ? 10 : 4;
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animationId);
      clearTimeout(scrollTimeout);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hidden lg:block pointer-events-none fixed inset-0 z-[99999] overflow-hidden"
    />
  );
}
