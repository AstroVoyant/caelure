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

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Particle class
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;
      life: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.vx = 0;
        this.vy = 0;
        this.size = 2;
        this.opacity = 1;
        this.color = '#fff';
        this.life = 1;
      }

      reset() {
        this.x = Math.random() * canvas!.width;
        this.y = effect === 'rain' ? -10 : Math.random() * canvas!.height;
        this.life = 1;
      }
    }

    const particles: Particle[] = [];
    let particleCount = 100;

    // Configure based on effect type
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
        // Aurora uses a different rendering method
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
    }

    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      if (effect === 'aurora') {
        // Draw aurora effect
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
      } else {
        particles.forEach(p => {
          if (effect === 'stars') {
            // Twinkling effect
            p.opacity = 0.3 + Math.sin(time * 3 + p.x) * 0.5;
          } else if (effect === 'fireflies') {
            // Wandering motion
            p.vx += (Math.random() - 0.5) * 0.1;
            p.vy += (Math.random() - 0.5) * 0.1;
            p.vx *= 0.99;
            p.vy *= 0.99;
            p.opacity = 0.5 + Math.sin(time * 5 + p.x) * 0.5;
          }

          p.x += p.vx;
          p.y += p.vy;

          // Reset particles that go off screen
          if (effect === 'snow' || effect === 'rain' || effect === 'confetti') {
            if (p.y > canvas.height + 10) {
              p.y = -10;
              p.x = Math.random() * canvas.width;
            }
          } else if (effect === 'bubbles') {
            if (p.y < -20) {
              p.y = canvas.height + 20;
              p.x = Math.random() * canvas.width;
            }
          } else if (effect === 'fireflies') {
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
          }

          // Draw particle
          ctx.beginPath();
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;

          if (effect === 'rain') {
            ctx.fillRect(p.x, p.y, 1, p.size * 3);
          } else if (effect === 'confetti') {
            ctx.fillRect(p.x, p.y, p.size, p.size / 2);
          } else if (effect === 'fireflies') {
            // Glowing effect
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
