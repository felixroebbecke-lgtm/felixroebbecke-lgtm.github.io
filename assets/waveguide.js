/* Draws the intro picture: a wave in a groove gap waveguide (seen from above,
   lid removed) that leaves through a horn antenna. An illustration only. */
(() => {
  const canvas = document.getElementById("waveguide");
  const button = document.getElementById("wave-toggle");
  const ctx = canvas.getContext("2d");

  const GROUND = [255, 255, 255];
  const CREST = [30, 64, 175];     // the CV's blue
  const TROUGH = [130, 165, 228];  // a lighter tone of it
  const CELL = 3;                 // size of one field sample in CSS pixels
  const SPEED = 2.4;              // radians per second
  const FLARE = 0.42;             // half opening angle of the horn, radians

  const field = document.createElement("canvas");
  const fctx = field.getContext("2d");
  const pins = document.createElement("canvas");
  let W, H, cols, rows, amp, phase, image;

  const smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

  function build() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = pins.width = Math.round(W * dpr);
    canvas.height = pins.height = Math.round(H * dpr);
    cols = Math.ceil(W / CELL);
    rows = Math.ceil(H / CELL);
    field.width = cols;
    field.height = rows;
    image = fctx.createImageData(cols, rows);
    amp = new Float32Array(cols * rows);
    phase = new Float32Array(cols * rows);

    const pitch = W < 600 ? 13 : 20;
    const half = pitch * 1.25;                    // half width of the groove
    const k = (2 * Math.PI) / (pitch * 3.6);      // wavelength
    const horn = W * 0.5;                         // where the groove starts to open
    const aperture = horn + Math.min(W * 0.13, H * 0.5);
    const axis = H * 0.5;

    // Centre line of the groove, with the distance travelled along it
    const path = [];
    let s = 0;
    for (let x = -60; x <= horn; x += 3) {
      const y = H * 0.24 + (axis - H * 0.24) * smooth((x - W * 0.12) / (W * 0.28));
      const p = path[path.length - 1];
      if (p) s += Math.hypot(x - p.x, y - p.y);
      path.push({ x, y, s });
    }
    const sHorn = s;
    const apex = horn - half / Math.tan(FLARE);   // point the horn's walls aim back to
    const rHorn = horn - apex;
    const rAperture = aperture - apex;

    // edge < 0: inside metal-free space, edge > 0: distance into the pin area
    function sample(x, y) {
      if (x < horn) {
        let best = Infinity, at = 0;
        for (const p of path) {
          const d = (p.x - x) ** 2 + (p.y - y) ** 2;
          if (d < best) { best = d; at = p.s; }
        }
        const d = Math.sqrt(best);
        return {
          edge: d - half,
          a: d < half ? Math.exp(-1.6 * (d / half) ** 2) : 0.2 * Math.exp(-(d - half) / (pitch * 0.45)),
          ph: k * at,
        };
      }
      const r = Math.hypot(x - apex, y - axis);
      const t = Math.abs(Math.atan2(y - axis, x - apex)) / FLARE;
      const ph = k * (sHorn + r - rHorn);
      if (x < aperture) {
        const edge = Math.abs(y - axis) - (x - apex) * Math.tan(FLARE);
        return { edge, a: edge < 0 ? Math.exp(-1.6 * t * t) : 0.2 * Math.exp(-edge / (pitch * 0.45)), ph };
      }
      return { edge: -1, a: Math.exp(-1.6 * t * t) * Math.sqrt(Math.min(1, rAperture / r)), ph };
    }

    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const f = sample((i + 0.5) * CELL, (j + 0.5) * CELL);
        amp[j * cols + i] = f.a;
        phase[j * cols + i] = f.ph;
      }
    }

    // Pins: square posts with a lit top-left edge
    const p = pins.getContext("2d");
    p.setTransform(dpr, 0, 0, dpr, 0, 0);
    p.clearRect(0, 0, W, H);
    const size = pitch * 0.56;
    const offset = (axis % pitch) - pitch / 2;
    for (let y = offset; y < H + pitch; y += pitch) {
      for (let x = pitch / 2; x < aperture; x += pitch) {
        if (sample(x, y).edge < size * 0.5) continue;
        const left = x - size / 2, top = y - size / 2;
        p.fillStyle = "#94a3b8";
        p.fillRect(left + 1.5, top + 1.5, size, size);
        p.fillStyle = "#cbd5e1";
        p.fillRect(left, top, size, size);
        p.fillStyle = "#f8fafc";
        p.fillRect(left, top, size, 1);
        p.fillRect(left, top, 1, size);
      }
    }
  }

  function draw(time) {
    const px = image.data;
    for (let n = 0; n < amp.length; n++) {
      const v = amp[n] * Math.cos(phase[n] - time * SPEED);
      const to = v > 0 ? CREST : TROUGH;
      const m = Math.abs(v);
      const o = n * 4;
      px[o] = GROUND[0] + (to[0] - GROUND[0]) * m;
      px[o + 1] = GROUND[1] + (to[1] - GROUND[1]) * m;
      px[o + 2] = GROUND[2] + (to[2] - GROUND[2]) * m;
      px[o + 3] = 255;
    }
    fctx.putImageData(image, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(field, 0, 0, canvas.width * (cols * CELL) / W, canvas.height * (rows * CELL) / H);
    ctx.drawImage(pins, 0, 0);
  }

  let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let visible = true;
  let clock = 0, last = 0, frame = 0;

  function tick(now) {
    clock += Math.min(0.05, (now - last) / 1000);
    last = now;
    draw(clock);
    frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    button.textContent = playing ? button.dataset.pause : button.dataset.play;
    if (playing && visible) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  button.hidden = false;
  button.addEventListener("click", () => { playing = !playing; update(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }).observe(canvas);
  new ResizeObserver(() => {
    if (canvas.clientWidth === W && canvas.clientHeight === H) return;
    build();
    draw(clock);
  }).observe(canvas);

  build();
  draw(0);
  update();
})();
