// Dựng ung-dung-thau/app/ban-do.js (34 tỉnh, thành) từ TopoJSON của gói @xdev-asia/vietnam-map-34-provinces (MIT).
//   node _src/ung-dung/ban-do.cjs <đường dẫn vn-geo.js>
const fs = require('fs'), path = require('path'); global.window = {}; require(path.resolve(process.argv[2]));
const T = window.VN_TOPO, { scale: S, translate: D } = T.transform;
const cung = T.arcs.map(a => { let x = 0, y = 0; return a.map(([p, q]) => { x += p; y += q; return [x * S[0] + D[0], y * S[1] + D[1]]; }); });
const K0 = 14, X = l => (l - 102) * K0 * 3.6, my = v => Math.log(Math.tan(Math.PI / 4 + v * Math.PI / 360)) * 180 / Math.PI, Y = v => (my(23.6) - my(v)) * K0 * 3.6;   // chiếu Mercator
/* giản lược từng cung (Douglas–Peucker) để đường biên chung của 2 tỉnh vẫn khít nhau */
const gian = (r, e) => { if (r.length < 3) return r; const [a, b] = [r[0], r[r.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let m = 0, k = 0; for (let i = 1; i < r.length - 1; i++) { const p = r[i], d = L < 1e-6 ? Math.hypot(p[0] - a[0], p[1] - a[1]) : Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L; if (d > m) { m = d; k = i; } } return m > e ? [...gian(r.slice(0, k + 1), e).slice(0, -1), ...gian(r.slice(k), e)] : [a, b]; };
const CG = cung.map(a => gian(a.map(([x, y]) => [X(x), Y(y)]), .42));
const lay = i => i < 0 ? [...CG[~i]].reverse() : CG[i], vong = r => r.flatMap((i, k) => lay(i).slice(k ? 1 : 0));
const dt = r => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += (r[j][0] - r[i][0]) * (r[j][1] + r[i][1]); return Math.abs(s / 2); };
const ra = T.objects.new.geometries.map(g => {
  const P = (g.type === 'Polygon' ? [g.arcs] : g.arcs).map(p => vong(p[0])).filter(r => dt(r) > 1.5).sort((a, b) => dt(b) - dt(a));
  const d = P.map(r => { let px, py, s = ''; r.forEach(([a, b], i) => { const x = Math.round(a * 10) / 10, y = Math.round(b * 10) / 10; if (!i) s = `M${x} ${y}`; else if (Math.abs(x - px) + Math.abs(y - py) < .5) return; else s += `L${x} ${y}`; px = x; py = y; }); return s + 'Z'; }).join('');
  const r = P[0]; let A = 0, cx = 0, cy = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const f = r[j][0] * r[i][1] - r[i][0] * r[j][1]; A += f; cx += (r[j][0] + r[i][0]) * f; cy += (r[j][1] + r[i][1]) * f; }
  return { n: g.properties.n, d, x: Math.round(cx / (3 * A)), y: Math.round(cy / (3 * A)) };
});
const js = '/* Ranh giới 34 tỉnh, thành phố của Việt Nam. Dựng từ gói @xdev-asia/vietnam-map-34-provinces (giấy phép MIT). */\nwindow.BAN_DO=' + JSON.stringify({ hs: [Math.round(X(111.9)), Math.round(Y(16.5))], ts: [Math.round(X(114.0)), Math.round(Y(9.6))], tinh: ra }) + ';\n';
fs.writeFileSync(path.join(__dirname, '../../ung-dung-thau/app/ban-do.js'), js); console.log(ra.length, js.length, ra.map(x => x.n + ' ' + x.x + ',' + x.y).join(' | '));
