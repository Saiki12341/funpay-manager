(() => {
  'use strict';
  let cfg = {},
    canvas,
    ctx,
    fade,
    frame = 0,
    last = 0,
    w = 0,
    h = 0,
    particles = [],
    time = 0,
    fadeTimer;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const rand = (a, b) => a + Math.random() * (b - a);
  const active = () => cfg.enabled && (cfg.force || !motion.matches) && !document.hidden;
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    canvas?.remove();
    canvas = null;
    ctx = null;
    fade?.remove();
    fade = null;
    clearTimeout(fadeTimer);
  }
  function seed() {
    const n = Math.round(((cfg.eco ? 24 : 65) * cfg.density) / 100);
    particles = Array.from({ length: n }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: rand(1, 4),
      v: rand(0.6, 1.5),
      phase: rand(0, 6.28),
    }));
  }
  function resize() {
    if (!canvas || !ctx) return;
    w = innerWidth;
    h = innerHeight;
    const d = cfg.eco ? 1 : Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  function start() {
    if (!active() || canvas || !document.documentElement) return;
    canvas = document.createElement('canvas');
    canvas.id = 'fpm-live-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.documentElement.append(canvas);
    ctx = canvas.getContext('2d');
    if (!ctx) {
      stop();
      return;
    }
    resize();
    seed();
    frame = requestAnimationFrame(draw);
  }
  function dot(x, y, r, color, a) {
    ctx.globalAlpha = a;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  function line(x, y, dx, dy, color, a, width) {
    ctx.globalAlpha = a;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }
  function draw(now) {
    frame = 0;
    if (!active() || !ctx || !canvas?.isConnected) {
      stop();
      return;
    }
    frame = requestAnimationFrame(draw);
    if (last && now - last < (cfg.eco ? 50 : 30)) return;
    const dt = (Math.min(0.1, last ? (now - last) / 1000 : 0.033) * cfg.speed) / 100;
    last = now;
    time += dt;
    ctx.clearRect(0, 0, w, h);
    const k = cfg.theme;
    for (const p of particles) {
      let x = p.x * w,
        y = p.y * h,
        pulse = 0.5 + 0.5 * Math.sin(time * 1.7 + p.phase);
      if (k === 'city' || k === 'cyberpunk') {
        p.y += dt * p.v * (k === 'city' ? 0.22 : 0.34);
        p.x -= dt * 0.025;
        line(
          x,
          y,
          -7,
          22 * p.v,
          k === 'city' ? '#b4d8ff' : p.phase > 3 ? '#ff72dc' : '#63eaff',
          0.22 + 0.22 * pulse,
          1.2,
        );
        if (k === 'city' && p.phase < 1.4) {
          dot(x, y, 3, '#ffc1df', 0.65);
        }
      } else if (k === 'winter' || k === 'holiday') {
        p.y += dt * 0.045 * p.v;
        p.x += dt * 0.012 * Math.sin(time + p.phase);
        dot(x, y, p.r * 0.75, '#ffffff', 0.38 + 0.45 * pulse);
        if (k === 'holiday' && p.phase < 1.5) dot(x, h * 0.08 + p.y * h * 0.13, 2.5, '#ffd18c', pulse * 0.7);
      } else if (k === 'fantasy') {
        p.x += dt * 0.012 * Math.sin(time + p.phase);
        p.y += dt * (p.phase < 2 ? 0.045 : -0.009);
        if (p.phase < 2) {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(time + p.phase);
          ctx.globalAlpha = 0.55;
          ctx.fillStyle = '#9cda75';
          ctx.beginPath();
          ctx.ellipse(0, 0, 5, 2.4, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          dot(x, y, p.r * 2, '#b4ff89', 0.09 * pulse);
          dot(x, y, p.r * 0.65, '#e5ff9d', 0.7 * pulse);
        }
      } else if (k === 'space') {
        dot(x, y, p.r * 0.55, '#e1d8ff', 0.15 + 0.7 * pulse);
        if (p.phase < 0.2) {
          p.x += dt * 0.15;
          p.y += dt * 0.09;
          line(x, y, -42, -25, '#d9d1ff', 0.65, 1.5);
        }
      } else {
        p.y -= dt * 0.012 * p.v;
        dot(x, y, p.r * 0.65, cfg.accent || '#aebeff', 0.1 + 0.3 * pulse);
      }
      p.x = (p.x + 1) % 1;
      p.y = (p.y + 1) % 1;
    }
    ctx.globalAlpha = 1;
  }
  function update(next) {
    const old = cfg;
    cfg = next;
    if (!active()) {
      stop();
      return;
    }
    if (old.wall !== undefined && old.wall !== cfg.wall && old.enabled && old.theme !== 'custom') {
      fade?.remove();
      clearTimeout(fadeTimer);
      fade = document.createElement('div');
      fade.id = 'fpm-live-fade';
      fade.setAttribute('aria-hidden', 'true');
      fade.style.backgroundColor = '#101724';
      fade.style.backgroundImage = `linear-gradient(rgb(4 8 18 / ${old.shade}),rgb(4 8 18 / ${old.shade})),${old.wall ? 'url(' + JSON.stringify(old.wall) + ')' : 'none'}`;
      document.documentElement.insertBefore(fade, canvas || null);
      const f = fade;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          f.style.opacity = '0';
        }),
      );
      fadeTimer = setTimeout(() => {
        f.remove();
        if (fade === f) fade = null;
      }, 650);
    }
    if (!canvas?.isConnected) {
      stop();
      start();
    } else if (old.theme !== cfg.theme || old.density !== cfg.density || old.eco !== cfg.eco) {
      resize();
      seed();
    }
  }
  document.addEventListener('visibilitychange', () => (active() ? start() : stop()));
  motion.addEventListener('change', () => (active() ? start() : stop()));
  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    if (!canvas || resizeFrame) return;
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0;
      resize();
    });
  });
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', start);
  globalThis.FPMLiveEffects = { update };
})();
