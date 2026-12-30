/**
 * Masso Dasuki cinematic motion runtime.
 * Lightweight, dependency-free, progressive enhancement only:
 * all content remains visible and usable without JavaScript or with reduced motion.
 */

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

const isReduced = () => reducedMotionQuery.matches;

function initReveals(): void {
  const targets = document.querySelectorAll<HTMLElement>('.reveal, .reveal-mask, .section-rule');
  if (!targets.length) return;

  if (isReduced() || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.05, rootMargin: '0px 0px -2% 0px' },
  );

  targets.forEach((el) => observer.observe(el));
}

function initHero(): void {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero || isReduced()) return;

  let frame = 0;
  let pointerX = 0.5;
  let pointerY = 0.5;

  const apply = () => {
    frame = 0;
    hero.style.setProperty('--mx', `${(pointerX * 100).toFixed(2)}%`);
    hero.style.setProperty('--my', `${(pointerY * 100).toFixed(2)}%`);
    const dx = (pointerX - 0.5) * 28;
    const dy = (pointerY - 0.5) * 22;
    hero.style.setProperty('--parallax-x', `${dx.toFixed(1)}px`);
    hero.style.setProperty('--parallax-y', `${dy.toFixed(1)}px`);
    hero.style.setProperty('--parallax-aurora-x', `${(-dx * 0.6).toFixed(1)}px`);
    hero.style.setProperty('--parallax-aurora-y', `${(-dy * 0.6).toFixed(1)}px`);
  };

  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const rect = hero.getBoundingClientRect();
    pointerX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    pointerY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    if (!frame) frame = requestAnimationFrame(apply);
  }, { passive: true });

  hero.addEventListener('pointerleave', () => {
    pointerX = 0.5;
    pointerY = 0.5;
    if (!frame) frame = requestAnimationFrame(apply);
  }, { passive: true });
}

function initMagneticButtons(): void {
  if (isReduced()) return;

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((button) => {
    let frame = 0;
    let offsetX = 0;
    let offsetY = 0;

    const apply = () => {
      frame = 0;
      button.style.setProperty('--mag-x', `${offsetX.toFixed(1)}px`);
      button.style.setProperty('--mag-y', `${offsetY.toFixed(1)}px`);
    };

    button.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = button.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;
      offsetX = relX * 9;
      offsetY = relY * 6;
      if (!frame) frame = requestAnimationFrame(apply);
    }, { passive: true });

    button.addEventListener('pointerleave', () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      button.style.removeProperty('--mag-x');
      button.style.removeProperty('--mag-y');
    }, { passive: true });
  });
}

function initSpotlights(): void {
  if (isReduced()) return;

  document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((surface) => {
    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      surface.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
      surface.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
      surface.style.setProperty('--spot-opacity', '1');
    };

    surface.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = surface.getBoundingClientRect();
      x = event.clientX - rect.left;
      y = event.clientY - rect.top;
      if (!frame) frame = requestAnimationFrame(apply);
    }, { passive: true });

    surface.addEventListener('pointerleave', () => {
      surface.style.setProperty('--spot-opacity', '0');
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }, { passive: true });
  });
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
  gold: boolean;
}

function initParticles(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-particles]');
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!canvas || !hero || isReduced()) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles: Particle[] = [];
  let raf = 0;
  let visible = true;

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(46, Math.max(18, Math.round((width * height) / 26000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.4 + 0.5,
      a: Math.random() * 0.45 + 0.15,
      gold: Math.random() > 0.32,
    }));
  };

  const draw = () => {
    raf = 0;
    if (!visible || document.hidden) return;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold
        ? `rgba(217, 182, 108, ${p.a.toFixed(2)})`
        : `rgba(110, 184, 138, ${(p.a * 0.85).toFixed(2)})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distSq = dx * dx + dy * dy;
        if (distSq > 15000) continue;
        const alpha = (1 - distSq / 15000) * 0.085;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(110, 184, 138, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
    raf = requestAnimationFrame(draw);
  };

  const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(draw); };
  const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

  resize();
  start();

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        visible ? start() : stop();
      },
      { threshold: 0 },
    );
    observer.observe(hero);
  }
}

function initNav(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const drawer = document.querySelector<HTMLElement>('[data-nav-drawer]');
  if (!toggle || !drawer) return;

  const labelOpen = toggle.dataset.labelOpen || 'Open navigation menu';
  const labelClose = toggle.dataset.labelClose || 'Close navigation menu';

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? labelClose : labelOpen);
    drawer.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 820) setOpen(false);
  }, { passive: true });
}

function boot(): void {
  if (document.documentElement.dataset.motionReady === 'true') return;
  document.documentElement.dataset.motionReady = 'true';
  initReveals();
  initHero();
  initMagneticButtons();
  initSpotlights();
  initParticles();
  initNav();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
