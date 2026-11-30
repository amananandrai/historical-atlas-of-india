// Geometry shared by the map and by tools/check-atlas.mjs: nothing here touches the page. Every shape
// of the atlas (the land, the borders) is an SVG path of straight lines only: M, L and Z.

// A path's rings, each a list of [x, y].
export function ringsOf(d) {
  const rings = [];
  let ring = null;
  for (const m of d.matchAll(/([MLZ])\s*(-?[\d.]+)?[\s,]*(-?[\d.]+)?/gi)) {
    const c = m[1].toUpperCase();
    if (c === 'Z') continue;
    if (c === 'M') { ring = []; rings.push(ring); }
    ring.push([+m[2], +m[3]]);
  }
  return rings;
}

// The box round a path, or round the part of it inside `clip` ({x, y, w, h}); null if nothing is.
export function bboxOfPath(d, clip) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const ring of ringsOf(d)) for (let [x, y] of ring) {
    if (clip) { x = Math.max(clip.x, Math.min(clip.x + clip.w, x)); y = Math.max(clip.y, Math.min(clip.y + clip.h, y)); }
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  return x1 >= x0 ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null;
}

// The box round several boxes and points ([x, y]).
export function unionBounds(items) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const it of items) {
    if (!it) continue;
    const [ax, ay, bx, by] = Array.isArray(it) ? [it[0], it[1], it[0], it[1]] : [it.x, it.y, it.x + it.w, it.y + it.h];
    if (ax < x0) x0 = ax; if (bx > x1) x1 = bx; if (ay < y0) y0 = ay; if (by > y1) y1 = by;
  }
  return x1 >= x0 ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null;
}

// A test for "is this point on land", for a path of land (even-odd, so lakes are not land).
export function landTest(d) {
  const rings = ringsOf(d).map((ring) => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [x, y] of ring) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return { ring, x0, y0, x1, y1 };
  });
  return (x, y) => {
    let inside = false;
    for (const { ring, x0, y0, x1, y1 } of rings) {
      if (x < x0 || x > x1 || y < y0 || y > y1) continue;
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i], [xj, yj] = ring[j];
        if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
      }
    }
    return inside;
  };
}

// A smooth line through points: a centripetal Catmull-Rom spline, which passes through every point and
// does not loop or overshoot where the points are unevenly spaced. Returns one cubic per leg:
// [[p1, c1, c2, p2], …]. Repeated points are dropped.
export function curveOf(points) {
  const pts = points.filter((p, i) => !i || p[0] !== points[i - 1][0] || p[1] !== points[i - 1][1]);
  const segs = [];
  const dist = (a, b) => Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1]));          // alpha = 0.5
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const d1 = dist(p0, p1), d2 = dist(p1, p2), d3 = dist(p2, p3);
    const c1 = d1 < 1e-6 ? p1 : [0, 1].map((k) => (d1 * d1 * p2[k] - d2 * d2 * p0[k] + (2 * d1 * d1 + 3 * d1 * d2 + d2 * d2) * p1[k]) / (3 * d1 * (d1 + d2)));
    const c2 = d3 < 1e-6 ? p2 : [0, 1].map((k) => (d3 * d3 * p1[k] - d2 * d2 * p3[k] + (2 * d3 * d3 + 3 * d3 * d2 + d2 * d2) * p2[k]) / (3 * d3 * (d3 + d2)));
    segs.push([p1, c1, c2, p2]);
  }
  return segs;
}

// The same line as an SVG path.
export function smoothPath(points) {
  const f = (n) => n.toFixed(1), segs = curveOf(points);
  if (!segs.length) return '';
  return `M${f(segs[0][0][0])} ${f(segs[0][0][1])}${segs.map(([, a, b, p]) => `C${f(a[0])} ${f(a[1])} ${f(b[0])} ${f(b[1])} ${f(p[0])} ${f(p[1])}`).join('')}`;
}

// Points along one leg of the line, about `step` apart.
export function sampleLeg([p1, c1, c2, p2], step = 2) {
  const n = Math.max(2, Math.ceil((Math.hypot(c1[0] - p1[0], c1[1] - p1[1]) + Math.hypot(c2[0] - c1[0], c2[1] - c1[1]) + Math.hypot(p2[0] - c2[0], p2[1] - c2[1])) / step));
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, e = t * t * t;
    out.push([a * p1[0] + b * c1[0] + c * c2[0] + e * p2[0], a * p1[1] + b * c1[1] + c * c2[1] + e * p2[1]]);
  }
  return out;
}
