import { useEffect, useRef } from 'react';

export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const stars = [];
    const shootingStars = [];
    const STAR_COUNT = 180;
    let rafId;
    let shootInterval;

    const resize = () => {
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
    };

    const makeStars = () => {
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.3 * dpr + 0.3,
          a: Math.random() * 0.8 + 0.1,
          tw: Math.random() * 0.02 + 0.005,
          dir: Math.random() > 0.5 ? 1 : -1,
          vy: (Math.random() * 0.15 + 0.02) * dpr
        });
      }
    };

    const launchShootingStar = () => {
      shootingStars.push({
        x: Math.random() * w,
        y: Math.random() * h * 0.5,
        len: (Math.random() * 80 + 60) * dpr,
        speed: (Math.random() * 8 + 6) * dpr,
        angle: Math.PI * 0.25,
        life: 1
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.a += s.tw * s.dir;
        if (s.a > 0.95 || s.a < 0.1) s.dir *= -1;
        s.y += s.vy;
        if (s.y > h) {
          s.y = 0;
          s.x = Math.random() * w;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.a})`;
        ctx.fill();
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        ss.life -= 0.012;

        const tailX = ss.x - Math.cos(ss.angle) * ss.len;
        const tailY = ss.y - Math.sin(ss.angle) * ss.len;
        const grad = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
        grad.addColorStop(0, `rgba(46, 230, 255, ${ss.life})`);
        grad.addColorStop(1, 'rgba(46, 230, 255, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        if (ss.life <= 0 || ss.x > w || ss.y > h) {
          shootingStars.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    resize();
    makeStars();
    draw();

    shootInterval = setInterval(() => {
      if (Math.random() > 0.6 && shootingStars.length < 2) launchShootingStar();
    }, 3500);

    const onResize = () => {
      resize();
      makeStars();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(shootInterval);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas id="starfield" ref={canvasRef} aria-hidden="true" />;
}
