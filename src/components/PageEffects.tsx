import { useEffect, useRef } from 'react';

interface PageEffectsProps {
  effect: string | null;
}

const PageEffects = ({ effect }: PageEffectsProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (!effect || effect === 'none') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;
      life: number;
      rotation: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.vx = 0;
        this.vy = 0;
        this.size = 2;
        this.opacity = 1;
        this.color = '#fff';
        this.life = 1;
        this.rotation = 0;
      }

      reset() {
        this.x = Math.random() * canvas!.width;
        this.y = effect === 'rain' ? -10 : Math.random() * canvas!.height;
        this.life = 1;
      }
    }

    const particles: Particle[] = [];
    let particleCount = 100;

    switch (effect) {
      case 'snow':
        particleCount = 150;
        for (let i = 0; i < particleCount; i++) {
          const p = new Particle();
          p.y = Math.random() * canvas.height;
          p.size = Math.random() * 4 + 1;
          p.vy = Math.random() * 1 + 0.5;
          p.vx = Math.random() * 0.5 - 0.25;
          p.opacity = Math.random() * 0.7 + 0.3;
          p.color = '#fff';
          particles.push(p);
        }
        break;

      case 'stars':
        particleCount = 200;
        for (let i = 0; i < particleCount; i++) {
          const p = new Particle();
          p.size = Math.random() * 2 + 0.5;
          p.opacity = Math.random();
          p.color = `hsl(${Math.random() * 60 + 200}, 80%, 80%)`;
          particles.push(p);
        }
        break;

      case 'confetti':
        particleCount = 80;
        for (let i = 0; i < particleCount; i++) {
          const p = new Particle();
          p.y = -20;
          p.size = Math.random() * 8 + 4;
          p.vy = Math.random() * 2 + 1;
          p.vx = Math.random() * 2 - 1;
          p.color = `hsl(${Math.random() * 360}, 80%, 60%)`;
          particles.push(p);
        }
        break;

      case 'rain':
        particleCount = 200;
        for (let i = 0; i < particleCount; i++) {
          const p = new Particle();
          p.y = Math.random() * canvas.height;
          p.size = Math.random() * 2 + 1;
          p.vy = Math.random() * 10 + 10;
          p.vx = 2;
          p.opacity = 0.4;
          p.color = '#6bf';
          particles.push(p);
        }
        break;

      case 'fireflies':
        particleCount = 50;
        for (let i = 0; i < particleCount; i++) {
          const p = new Particle();
          p.size = Math.random() * 3 + 2;
          p.vx = Math.random() * 0.5 - 0.25;
          p.vy = Math.random() * 0.5 - 0.25;
          p.color = `hsl(${Math.random() * 40 + 40}, 100%, 60%)`;
          particles.push(p);
        }
        break;

      case 'bubbles':
        particleCount = 60;
        for (let i = 0; i < particleCount; i++) {
          const p = new Particle();
          p.y = canvas.height + 20;
          p.size = Math.random() * 15 + 5;
          p.vy = -(Math.random() * 1 + 0.5);
          p.vx = Math.random() * 0.4 - 0.2;
          p.opacity = 0.3;
          p.color = `hsl(${Math.random() * 60 + 180}, 70%, 70%)`;
          particles.push(p);
        }
        break;

      case 'aurora':
        break;

      case 'matrix':
        particleCount = 100;
        for (let i = 0; i < particleCount; i++) {
          const p = new Particle();
          p.x = Math.random() * canvas.width;
          p.y = Math.random() * canvas.height;
          p.vy = Math.random() * 5 + 3;
          p.size = 14;
          p.color = '#0f0';
          p.opacity = Math.random() * 0.5 + 0.5;
          particles.push(p);
        }
        break;

      case 'sakura':
        particleCount = 80;
        for (let i = 0; i < particleCount; i++) {
          const p = new Particle();
          p.y = Math.random() * canvas.height;
          p.size = Math.random() * 6 + 3;
          p.vy = Math.random() * 1.5 + 0.5;
          p.vx = Math.random() * 1.5 - 0.5;
          p.opacity = Math.random() * 0.6 + 0.3;
          p.color = `hsl(${Math.random() * 20 + 340}, 80%, ${Math.random() * 20 + 70}%)`;
          p.rotation = Math.random() * 360;
          particles.push(p);
        }
        break;

      case 'embers':
        particleCount = 70;
        for (let i = 0; i < particleCount; i++) {
          const p = new Particle();
          p.y = canvas.height + 10;
          p.size = Math.random() * 3 + 1;
          p.vy = -(Math.random() * 2 + 1);
          p.vx = Math.random() * 1 - 0.5;
          p.opacity = Math.random() * 0.8 + 0.2;
          p.color = `hsl(${Math.random() * 30 + 10}, 100%, ${Math.random() * 30 + 50}%)`;
          particles.push(p);
        }
        break;

      case 'lightning-storm':
        // Uses a different rendering method
        break;

      case 'galaxy':
        particleCount = 300;
        for (let i = 0; i < particleCount; i++) {
          const p = new Particle();
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.random() * Math.min(canvas.width, canvas.height) * 0.4;
          p.x = canvas.width / 2 + Math.cos(angle) * radius;
          p.y = canvas.height / 2 + Math.sin(angle) * radius;
          p.size = Math.random() * 2 + 0.5;
          p.opacity = Math.random() * 0.8 + 0.2;
          p.color = `hsl(${Math.random() * 60 + 240}, 80%, ${Math.random() * 30 + 60}%)`;
          p.rotation = angle;
          particles.push(p);
        }
        break;
    }

    let time = 0;
    let lightningTimer = 0;
    let lightningActive = false;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      if (effect === 'aurora') {
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        const hue1 = (Math.sin(time) * 30 + 120) % 360;
        const hue2 = (Math.sin(time + 2) * 30 + 200) % 360;
        gradient.addColorStop(0, `hsla(${hue1}, 70%, 50%, 0.1)`);
        gradient.addColorStop(0.5, `hsla(${hue2}, 70%, 50%, 0.15)`);
        gradient.addColorStop(1, `hsla(${hue1 + 60}, 70%, 50%, 0.1)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else if (effect === 'matrix') {
        const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789';
        ctx.font = '14px monospace';
        particles.forEach(p => {
          ctx.fillStyle = `rgba(0, 255, 0, ${p.opacity})`;
          ctx.fillText(chars[Math.floor(Math.random() * chars.length)], p.x, p.y);
          p.y += p.vy;
          if (p.y > canvas.height) {
            p.y = 0;
            p.x = Math.random() * canvas.width;
          }
        });
      } else if (effect === 'lightning-storm') {
        lightningTimer += 0.016;
        if (lightningTimer > 2 + Math.random() * 3) {
          lightningActive = true;
          lightningTimer = 0;
        }
        if (lightningActive) {
          ctx.strokeStyle = `rgba(180, 200, 255, ${0.6 + Math.random() * 0.4})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          let x = Math.random() * canvas.width;
          let y = 0;
          ctx.moveTo(x, y);
          while (y < canvas.height * 0.7) {
            x += (Math.random() - 0.5) * 60;
            y += Math.random() * 40 + 10;
            ctx.lineTo(x, y);
          }
          ctx.stroke();
          // Flash
          ctx.fillStyle = `rgba(200, 220, 255, 0.03)`;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          lightningActive = false;
        }
      } else if (effect === 'galaxy') {
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        particles.forEach(p => {
          const dx = p.x - cx;
          const dy = p.y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const angle = Math.atan2(dy, dx) + 0.002 * (200 / (dist + 50));
          p.x = cx + Math.cos(angle) * dist;
          p.y = cy + Math.sin(angle) * dist;
          p.opacity = 0.3 + Math.sin(time * 2 + dist * 0.01) * 0.5;

          ctx.beginPath();
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        particles.forEach(p => {
          if (effect === 'stars') {
            p.opacity = 0.3 + Math.sin(time * 3 + p.x) * 0.5;
          } else if (effect === 'fireflies') {
            p.vx += (Math.random() - 0.5) * 0.1;
            p.vy += (Math.random() - 0.5) * 0.1;
            p.vx *= 0.99;
            p.vy *= 0.99;
            p.opacity = 0.5 + Math.sin(time * 5 + p.x) * 0.5;
          } else if (effect === 'sakura') {
            p.rotation += 1;
            p.vx = Math.sin(time + p.y * 0.01) * 0.5;
          } else if (effect === 'embers') {
            p.vx += (Math.random() - 0.5) * 0.05;
            p.opacity -= 0.002;
            if (p.opacity <= 0) {
              p.y = canvas.height + 10;
              p.x = Math.random() * canvas.width;
              p.opacity = Math.random() * 0.8 + 0.2;
            }
          }

          p.x += p.vx;
          p.y += p.vy;

          if (effect === 'snow' || effect === 'rain' || effect === 'confetti' || effect === 'sakura') {
            if (p.y > canvas.height + 10) {
              p.y = -10;
              p.x = Math.random() * canvas.width;
            }
          } else if (effect === 'bubbles') {
            if (p.y < -20) {
              p.y = canvas.height + 20;
              p.x = Math.random() * canvas.width;
            }
          } else if (effect === 'embers') {
            if (p.y < -10) {
              p.y = canvas.height + 10;
              p.x = Math.random() * canvas.width;
              p.opacity = Math.random() * 0.8 + 0.2;
            }
          } else if (effect === 'fireflies') {
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
          }

          ctx.beginPath();
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;

          if (effect === 'rain') {
            ctx.fillRect(p.x, p.y, 1, p.size * 3);
          } else if (effect === 'confetti') {
            ctx.fillRect(p.x, p.y, p.size, p.size / 2);
          } else if (effect === 'sakura') {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else if (effect === 'fireflies') {
            const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
            grd.addColorStop(0, p.color);
            grd.addColorStop(1, 'transparent');
            ctx.fillStyle = grd;
            ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
            ctx.fill();
          } else if (effect === 'bubbles') {
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 1;
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.stroke();
          } else if (effect === 'embers') {
            const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
            grd.addColorStop(0, p.color);
            grd.addColorStop(1, 'transparent');
            ctx.fillStyle = grd;
            ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      ctx.globalAlpha = 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [effect]);

  if (!effect || effect === 'none') return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default PageEffects;
