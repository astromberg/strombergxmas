// ─────────────────────────────────────────────────────────────
//  HAND-DRAWN ART LOADER
//  Drop a transparent PNG into the "art" folder with one of the
//  names listed in ART-GUIDE.txt (e.g. art/sleigh.png) and the
//  games will use your drawing instead of the built-in shapes.
//  Missing files are simply skipped.
// ─────────────────────────────────────────────────────────────
window.Art = (function () {
  const imgs = {};
  function load(names) {
    names.forEach(n => {
      const i = new Image();
      i.onload = () => { imgs[n] = i; };
      i.src = 'art/' + n + '.png';
    });
  }
  // Draws the image fitted inside the box (keeps its proportions, sits on the bottom edge).
  // Returns false if there is no drawing, so the caller can draw its fallback shape.
  function draw(ctx, n, x, y, w, h) {
    const i = imgs[n];
    if (!i) return false;
    const s = Math.min(w / i.width, h / i.height);
    const dw = i.width * s, dh = i.height * s;
    ctx.drawImage(i, x + (w - dw) / 2, y + (h - dh), dw, dh);
    return true;
  }
  // Same as draw, plus an outline around the drawing's shape.
  // px = outline thickness on screen, alpha = how strong it is.
  const outlined = {};
  function drawOutlined(ctx, n, x, y, w, h, color, px, alpha) {
    const i = imgs[n];
    if (!i) return false;
    const s = Math.min(w / i.width, h / i.height);
    const dw = i.width * s, dh = i.height * s, dx = x + (w - dw) / 2, dy = y + (h - dh);
    const p = Math.max(1, Math.round(px / s));
    const key = n + '|' + color + '|' + p + '|' + alpha;
    let c = outlined[key];
    if (!c) {
      const sil = document.createElement('canvas'); sil.width = i.width; sil.height = i.height;
      const sx = sil.getContext('2d'); sx.drawImage(i, 0, 0); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = color; sx.fillRect(0, 0, i.width, i.height);
      const ring = document.createElement('canvas'); ring.width = i.width + p * 2; ring.height = i.height + p * 2;
      const rx = ring.getContext('2d');
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; rx.drawImage(sil, p + Math.cos(a) * p, p + Math.sin(a) * p); }
      c = document.createElement('canvas'); c.width = ring.width; c.height = ring.height;
      const cx = c.getContext('2d'); cx.globalAlpha = alpha; cx.drawImage(ring, 0, 0); cx.globalAlpha = 1; cx.drawImage(i, p, p);
      outlined[key] = c;
    }
    ctx.drawImage(c, dx - p * s, dy - p * s, c.width * s, c.height * s);
    return true;
  }
  return { load, draw, drawOutlined, has: n => !!imgs[n], get: n => imgs[n] };
})();
