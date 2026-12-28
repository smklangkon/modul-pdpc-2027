// Alat binaan geometri dan rajah 3D untuk animasi melukis T1 hingga T3 (poligon, bulatan, bentangan, pelan dan dongakan, pembinaan). Perlu animasi-lakon.js.
(function (G) {
  const { lk, f1 } = G.ALAT || {}; if (!lk || !lk.lakon) return;
  const { P, WN, T } = lk, { MERAH, BIRU, HIJAU, JINGGA, HITAM } = WN, rad = d => d * Math.PI / 180;
  // ---- titik dan sudut
  const sd = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, jr = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), kut = (c, r, a) => [c[0] + r * Math.cos(rad(a)), c[1] + r * Math.sin(rad(a))], tgh = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  // titik silang dua lengkok (pusat A jejari r, pusat B jejari q): [sebelah kiri AB, sebelah kanan AB]
  const temu = (A, r, B, q) => { const d = jr(A, B), a = (r * r - q * q + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r * r - a * a)), m = kut(A, a, sd(A, B)); return [kut(m, h, sd(A, B) + 90), kut(m, h, sd(A, B) - 90)]; };
  const ttk = (p, t, d, x) => P.titik(p, t, { w: HITAM, d: d || [0, -15], r: 4, ...x }), gr = (a, b, x) => P.garis(a, b, { w: HITAM, tb: 2.600, alat: 0, ...x }), tebal = (a, b, x) => P.garis(a, b, { w: MERAH, tb: 3.800, n: 1000, ...x });
  const kaw = (c, r, a0, a1, x) => P.lengkok(c, r, a0, a1, { w: BIRU, tb: 2, n: 700, ...x }), dekat = (c, z, g = 11, x) => kaw(c, jr(c, z), sd(c, z) - g, sd(c, z) + g, x), segi = (A, x) => A.map((p, i) => gr(p, A[(i + 1) % A.length], x));
  const S1 = (l, c, g, x) => ({ l, c, g, ...x }), kosong = (u, H, O, x) => ({ kertas: 'putih', u, O, H, ...x });
  // ---- objek tiga dimensi: V bucu, M muka, E tepi
  // prisma dengan keratan rentas k (lawan jam), huruf depan hf dan belakang hb; '.' bermaksud titik pada lengkung (tiada tepi)
  function prisma(k, hf, hb, y0, y1) {
    const V = {}, M = [], E = [], n = k.length, F = [], B = []; k.forEach((p, i) => { const a = hf[i] === '.' ? 'f' + i + hf : hf[i], b = hb[i] === '.' ? 'b' + i + hf : hb[i]; V[a] = [p[0], y0, p[1]]; V[b] = [p[0], y1, p[1]]; F.push(a); B.push(b); });
    M.push(F, B); for (let i = 0; i < n; i++) { const j = (i + 1) % n; M.push([F[i], F[j], B[j], B[i]]); E.push([F[i], F[j]], [B[i], B[j]]); if (hf[i] !== '.') E.push([F[i], B[i]]); } return { V, M, E };
  }
  const dariMuka = (V, M) => { const E = [], ada = new Set(); M.forEach(m => m.forEach((a, i) => { const b = m[(i + 1) % m.length], s = [a, b].sort().join('|'); if (!ada.has(s)) { ada.add(s); E.push([a, b]); } })); return { V, M, E }; };
  const gabung = (...A) => ({ V: Object.assign({}, ...A.map(a => a.V)), M: A.flatMap(a => a.M), E: A.flatMap(a => a.E), kon: A.map(a => a.kon).find(Boolean) });
  const kon = (cx, cy, r, h, puncak) => { const V = { [puncak]: [cx, cy, h], J: [cx - r, cy, 0], K: [cx + r, cy, 0], M: [cx, cy + r, 0] }, N = 40, R = Array.from({ length: N }, (_, i) => { const a = i / N * Math.PI * 2; V['k' + i] = [cx + r * Math.cos(a), cy + r * Math.sin(a), 0]; return 'k' + i; }); return { V, M: [R, ...R.map((a, i) => [puncak, a, R[(i + 1) % N]])], E: R.map((a, i) => [a, R[(i + 1) % N]]), kon: { puncak, R } }; };
  // unjuran serong ke dalam kotak [x, y, lebar, tinggi]; ar = 1 kedalaman ke kanan, -1 ke kiri
  function tiga(bd, kt, ar, o = {}) {
    const a = .46 * ar, b = .36, V = bd.V, p2 = p => [p[0] + a * p[1], p[2] + b * p[1]], S = Object.values(V).map(p2), xs = S.map(p => p[0]), ys = S.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...ys), z1 = Math.max(...ys), s = Math.min(kt[2] / (x1 - x0), kt[3] / (z1 - z0)), ox = kt[0] + (kt[2] - s * (x1 - x0)) / 2 - s * x0, oy = kt[1] + kt[3] - (kt[3] - s * (z1 - z0)) / 2 + s * z0, px = p => { const q = p2(p); return [ox + s * q[0], oy - s * q[1]]; };
    const E = [...bd.E]; if (bd.kon) { const q = bd.kon, A = px(V[q.puncak]), R = q.R.map(k => { const z = px(V[k]); return [Math.atan2(z[0] - A[0], z[1] - A[1]), k]; }).sort((m, n) => m[0] - n[0]); E.push([q.puncak, R[0][1]], [q.puncak, R[R.length - 1][1]]); }
    // muka dengan satah, untuk menguji bahagian yang terlindung
    const sub = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]], dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2], sil = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], d = [-a, 1, -b];
    const Mk = bd.M.map(m => { const A = m.map(k => V[k]); let n = [0, 0, 0]; for (let i = 0; i < A.length; i++) { const c = sil(sub(A[i], A[0]), sub(A[(i + 1) % A.length], A[0])); n = [n[0] + c[0], n[1] + c[1], n[2] + c[2]]; } return { n, A, B: A.map(p2) }; });
    const dalam = (p, B) => { let c = false; for (let i = 0, j = B.length - 1; i < B.length; j = i++) if ((B[i][1] > p[1]) !== (B[j][1] > p[1]) && p[0] < (B[j][0] - B[i][0]) * (p[1] - B[i][1]) / (B[j][1] - B[i][1]) + B[i][0]) c = !c; return c; };
    const lindung = p => Mk.some(m => { const nd = dot(m.n, d); if (Math.abs(nd) < 1e-6) return false; const t = dot(m.n, sub(m.A[0], p)) / nd; return t < -1e-3 && dalam(p2(p), m.B); });
    let nampak = '', sorok = ''; E.forEach(([u, v]) => { const A = V[u], B = V[v], N = 26; let mula = 0, lalu = null; for (let i = 0; i <= N; i++) { const h = i < N ? lindung([0, 1, 2].map(c => A[c] + (B[c] - A[c]) * (i + .5) / N)) : null; if (lalu !== null && h !== lalu) { const q = f => px([0, 1, 2].map(c => A[c] + (B[c] - A[c]) * f)), [g1, g2] = [q(mula / N), q(i / N)], dd = `M${f1(g1[0])} ${f1(g1[1])}L${f1(g2[0])} ${f1(g2[1])}`; if (lalu) sorok += dd; else nampak += dd; mula = i; } lalu = h; } });
    const cx = S.reduce((q, p) => q + p[0], 0) / S.length, cz = S.reduce((q, p) => q + p[1], 0) / S.length, huruf = Object.keys(V).filter(k => /^[A-Z]$/.test(k)).map(k => { const q = p2(V[k]), g = px(V[k]), dl = (o.dl || {})[k]; let dx = q[0] - cx, dy = -(q[1] - cz); const l = Math.hypot(dx, dy) || 1; [dx, dy] = dl || [dx / l * 11, dy / l * 11]; return T(g[0] + dx, g[1] + dy + 5, k, HITAM, o.sz || 14); }).join('');
    const ukur = (o.uk || []).map(([u, v, t, dx, dy]) => { const A = px(V[u] || u), B = px(V[v] || v); return T((A[0] + B[0]) / 2 + dx, (A[1] + B[1]) / 2 + dy + 5, t, BIRU, 14); }).join('');
    const isi = Mk.map(m => m).filter(m => true) && bd.M.map(m => `<path d="M${m.map(k => px(V[k]).map(f1).join(' ')).join('L')}Z" fill="#eef4f7" stroke="none"/>`).join('');
    const svg = isi + `<path d="${sorok}" stroke="#5f7480" stroke-width="1.400" stroke-dasharray="5 4" fill="none"/><path d="${nampak}" stroke="${HITAM}" stroke-width="2.200" fill="none" stroke-linecap="round"/>` + huruf + ukur;
    const hul = () => { const Z = [bd.kon.puncak, ...bd.kon.R].map(k => px(V[k])).sort((p, q) => p[0] - q[0] || p[1] - q[1]), st = Q => { const h = []; Q.forEach(p => { while (h.length > 1 && (h[h.length - 1][0] - h[h.length - 2][0]) * (p[1] - h[h.length - 2][1]) - (h[h.length - 1][1] - h[h.length - 2][1]) * (p[0] - h[h.length - 2][0]) <= 0) h.pop(); h.push(p); }); return h; }; return [...st(Z).slice(0, -1), ...st([...Z].reverse()).slice(0, -1)]; }; const muka = I => I.map(m => m === 'KON' ? `<path d="M${hul().map(p => p.map(f1).join(' ')).join('L')}Z" fill="#ffd54a" fill-opacity=".62" stroke="${JINGGA}" stroke-width="2"/>` : `<path d="M${[...m].map(k => px(V[k]).map(f1).join(' ')).join('L')}Z" fill="#ffd54a" fill-opacity=".62" stroke="${JINGGA}" stroke-width="2"/>`).join(''), tepi = I => I.map(([u, v]) => { const A = px(V[u]), B = px(V[v]); return `<path d="M${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}" stroke="${HIJAU}" stroke-width="6" stroke-linecap="round" fill="none"/>`; }).join('');
    const kot = { x0: ox + s * x0, x1: ox + s * x1, y0: oy - s * z1, y1: oy - s * z0 }; return { svg, muka, tepi, px, kot, s, a, b };
  }
  lk.geo = { rad, sd, jr, kut, tgh, temu, ttk, gr, tebal, kaw, dekat, segi, S1, kosong, prisma, dariMuka, gabung, kon, tiga };
})(typeof window !== 'undefined' ? window : globalThis);
