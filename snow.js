// Gentle falling snow behind every page.
(function () {
  const c = document.createElement('canvas');
  c.id = 'snow';
  document.body.prepend(c);
  const ctx = c.getContext('2d');
  let w, h, flakes = [];
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    w = innerWidth; h = innerHeight;
    c.width = w * dpr; c.height = h * dpr;
    c.style.width = w + 'px'; c.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(140, w * h / 9000));
    flakes = Array.from({ length: n }, () => make(true));
  }
  function make(anyY) {
    const r = Math.random() * 2.2 + 0.6;
    return { x: Math.random() * w, y: anyY ? Math.random() * h : -5, r, vy: r * 0.35 + 0.2, ph: Math.random() * 6.28, a: Math.random() * 0.5 + 0.3 };
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick(t) {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy;
      f.x += Math.sin(t / 1600 + f.ph) * 0.3;
      if (f.y > h + 5) Object.assign(f, make(false));
      ctx.globalAlpha = f.a;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fillStyle = '#fff'; ctx.fill();
    }
    if (!reduce) requestAnimationFrame(tick);
  }
  addEventListener('resize', resize);
  resize();
  requestAnimationFrame(tick);
})();
