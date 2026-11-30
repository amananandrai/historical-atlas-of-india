// The map's camera: it moves an SVG's viewBox so that a part of the map fills the stage. The atlas's
// overview keeps the whole frame; a dynasty's view and the tours zoom to their subject.
// `--mk` on the SVG is the scale that keeps markers and names (class "mk") near their size on screen.
export function createCamera(svg, base, reduceMotion = false) {
  let box = { ...base }, token = 0, atBase = true, last = null;
  const size = () => { const r = svg.getBoundingClientRect(); return { W: r.width || 1, H: r.height || 1 }; };
  const baseScale = () => { const { W, H } = size(); return Math.min(W / base.w, H / base.h); };
  function apply(b) {
    box = b;
    svg.setAttribute('viewBox', `${b.x.toFixed(2)} ${b.y.toFixed(2)} ${b.w.toFixed(2)} ${b.h.toFixed(2)}`);
    const { W, H } = size(), z = Math.min(W / b.w, H / b.h) / baseScale();
    svg.style.setProperty('--mk', (z ** -0.8).toFixed(4));
  }
  // The viewBox that puts `bounds` in the middle of the stage, clear of `inset` (px on each side taken
  // up by a panel); it has the stage's own proportions, so the whole stage is map.
  function plan(bounds, { pad = 0.14, minSize = 150, maxZoom = 7, inset = {} } = {}) {
    const { W, H } = size(), l = inset.left || 0, r = inset.right || 0, t = inset.top || 0, btm = inset.bottom || 0;
    const aw = Math.max(80, W - l - r), ah = Math.max(80, H - t - btm);
    const bw = Math.max(minSize, bounds.w * (1 + 2 * pad)), bh = Math.max(minSize, bounds.h * (1 + 2 * pad));
    const s = Math.min(aw / bw, ah / bh, baseScale() * maxZoom);          // px per map unit
    const cx = bounds.x + bounds.w / 2, cy = bounds.y + bounds.h / 2;
    return { x: cx - (l + aw / 2) / s, y: cy - (t + ah / 2) / s, w: W / s, h: H / s, scale: s };
  }
  function moveTo(target, duration) {
    const my = ++token, from = box;
    if (reduceMotion || !duration) { apply(target); return Promise.resolve(); }
    svg.classList.add('moving');
    const t0 = performance.now();
    const fc = [from.x + from.w / 2, from.y + from.h / 2], tc = [target.x + target.w / 2, target.y + target.h / 2];
    return new Promise((done) => {
      const frame = (now) => {
        if (my !== token) return done();
        const p = Math.min(1, (now - t0) / duration), e = p < 0.5 ? 4 * p * p * p : 1 - ((-2 * p + 2) ** 3) / 2;
        // The size changes by equal ratios, so a zoom feels even from start to end.
        const w = from.w * (target.w / from.w) ** e, h = from.h * (target.h / from.h) ** e;
        const cx = fc[0] + (tc[0] - fc[0]) * e, cy = fc[1] + (tc[1] - fc[1]) * e;
        apply({ x: cx - w / 2, y: cy - h / 2, w, h });
        if (p < 1) requestAnimationFrame(frame); else { svg.classList.remove('moving'); done(); }
      };
      requestAnimationFrame(frame);
    });
  }
  return {
    plan,
    fitTo(bounds, opts = {}) { atBase = false; last = { bounds, opts }; return moveTo(plan(bounds, opts), opts.duration ?? 900); },
    reset(duration = 0) { last = null; if (atBase && !duration) { apply({ ...base }); return Promise.resolve(); } atBase = true; return moveTo({ ...base }, duration); },
    // After the stage changes size.
    refit() { if (last) apply(plan(last.bounds, last.opts)); else apply({ ...base }); },
    get zoomed() { return !atBase; },
  };
}
