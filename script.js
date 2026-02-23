/* ──────────────────────────────────────────
   script.js — Portfolio v2 Interactions
   Khalander Jamsheed | 2026
────────────────────────────────────────── */

/* ── 1. PARTICLE CANVAS ─────────────────── */
(function () {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, pts = [], raf;

  const CFG = { n: 80, colors: ['rgba(99,179,237,', 'rgba(79,209,197,', 'rgba(159,122,234,'], maxR: 2, spd: 0.3, dist: 120, lineAlpha: 0.06 };

  const rand = (a, b) => Math.random() * (b - a) + a;

  class Pt {
    constructor() { this.init(); }
    init() {
      this.x = rand(0, W);
      this.y = rand(0, H);
      this.vx = rand(-.4, .4) * CFG.spd;
      this.vy = rand(-.4, .4) * CFG.spd;
      this.r = rand(.5, CFG.maxR);
      this.c = CFG.colors[Math.floor(rand(0, CFG.colors.length))];
      this.a = rand(.18, .55);
    }
    move() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.c + this.a + ')';
      ctx.fill();
    }
  }

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }

  function init() { resize(); pts = Array.from({ length: CFG.n }, () => new Pt()); }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < CFG.dist) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(99,179,237,${CFG.lineAlpha * (1 - d / CFG.dist)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }
    pts.forEach(p => { p.move(); p.draw(); });
    raf = requestAnimationFrame(loop);
  }

  // Mouse repulsion
  window.addEventListener('mousemove', e => {
    pts.forEach(p => {
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 90) {
        p.vx -= (dx / d) * .45;
        p.vy -= (dy / d) * .45;
        const s = Math.hypot(p.vx, p.vy);
        if (s > 2.5) { p.vx = p.vx / s * 2.5; p.vy = p.vy / s * 2.5; }
      }
    });
  });

  window.addEventListener('resize', () => { cancelAnimationFrame(raf); init(); loop(); });
  init(); loop();
})();


/* ── 2. NAVBAR ──────────────────────────── */
(function () {
  const nav = document.getElementById('navbar');
  const ham = document.getElementById('hamburger');
  const nl = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 50));

  ham?.addEventListener('click', () => nl.classList.toggle('open'));
  links.forEach(l => l.addEventListener('click', () => nl.classList.remove('open')));

  const secs = document.querySelectorAll('section[id]');
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        document.querySelector(`.nav-link[href="#${e.target.id}"]`)?.classList.add('active');
      }
    });
  }, { threshold: 0.4 }).observe_all = secs.forEach(s => new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      links.forEach(l => l.classList.remove('active'));
      document.querySelector(`.nav-link[href="#${s.id}"]`)?.classList.add('active');
    }
  }, { threshold: 0.35, rootMargin: '-100px 0px -40% 0px' }).observe(s));
})();


/* ── 3. TYPING EFFECT ───────────────────── */
(function () {
  const el = document.getElementById('typedText');
  if (!el) return;
  const phrases = [
    'Distributed Systems',
    'Event-Driven APIs',
    'Cloud-Native Backends',
    'FastAPI Microservices',
    'Real-Time Pipelines',
    'Scalable Architectures',
    'AI-Powered Search Engines',
  ];
  let pi = 0, ci = 0, del = false;

  function tick() {
    const p = phrases[pi];
    el.textContent = del ? p.slice(0, --ci) : p.slice(0, ++ci);
    if (!del && ci === p.length) { del = true; return setTimeout(tick, 1800); }
    if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; return setTimeout(tick, 380); }
    setTimeout(tick, del ? 32 : 58);
  }
  setTimeout(tick, 1000);
})();


/* ── 4. SCROLL REVEAL ───────────────────── */
(function () {
  const targets = document.querySelectorAll(
    '.reveal, .skill-card, .proj-card, .tl-item, .edu-card, .ach-card, .contact-info, .contact-cta'
  );
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const d = parseInt(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('visible'), d);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  targets.forEach(el => io.observe(el));
})();


/* ── 5. BADGE STAGGER ───────────────────── */
(function () {
  document.querySelectorAll('.skill-card').forEach((card, ci) => {
    card.querySelectorAll('.badge').forEach((b, bi) => {
      b.style.transitionDelay = `${bi * 55 + ci * 70}ms`;
    });
    new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        card.querySelectorAll('.badge').forEach(b => b.classList.add('visible'));
      }
    }, { threshold: 0.25 }).observe(card);
  });
})();


/* ── 6. COUNTER ANIMATION ───────────────── */
(function () {
  document.querySelectorAll('.counter').forEach(el => {
    new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      const target = +el.dataset.target, dur = 1800, step = 16;
      let cur = 0, timer = setInterval(() => {
        cur += target / (dur / step);
        if (cur >= target) { cur = target; clearInterval(timer); }
        el.textContent = Math.floor(cur);
      }, step);
    }, { threshold: 0.6 }).observe(el);
  });
})();


/* ── 7. PROJECT CARD 3D TILT ────────────── */
(function () {
  document.querySelectorAll('.proj-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) scale(1.01)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
})();


/* ── 8. CURSOR GLOW ────────────────────── */
(function () {
  const g = document.createElement('div');
  Object.assign(g.style, {
    position: 'fixed', width: '420px', height: '420px', borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(99,179,237,.055) 0%, transparent 70%)',
    pointerEvents: 'none', zIndex: '0', transform: 'translate(-50%,-50%)',
    transition: 'left .12s linear, top .12s linear',
  });
  document.body.appendChild(g);
  window.addEventListener('mousemove', e => { g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px'; });
})();


/* ── 9. BACK TO TOP ────────────────────── */
(function () {
  const btn = document.getElementById('btt');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('show', scrollY > 400));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();


/* ── 10. SMOOTH ANCHOR SCROLL ───────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const t = document.querySelector(this.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});


/* ── 11. HERO ENTRANCE ──────────────────── */
(function () {
  // Stats bar entrance
  const stats = document.querySelector('.stats-wrap');
  if (stats) {
    stats.style.opacity = '0';
    stats.style.transform = 'translateY(30px)';
    stats.style.transition = 'opacity .9s ease .2s, transform .9s ease .2s';
    new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        stats.style.opacity = '1';
        stats.style.transform = 'translateY(0)';
      }
    }, { threshold: 0.3 }).observe(stats);
  }
})();


/* ── 12. ACTIVE NAV HIGHLIGHT ───────────── */
(function () {
  const sections = [...document.querySelectorAll('section[id]')];
  const navLinks = document.querySelectorAll('.nav-link');

  function update() {
    const scrollY = window.scrollY + 140;
    let current = sections[0]?.id || '';
    sections.forEach(s => { if (s.offsetTop <= scrollY) current = s.id; });
    navLinks.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    });
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
