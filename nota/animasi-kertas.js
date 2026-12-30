// Alat bersama untuk animasi melukis di atas kertas graf (T5 Bab 6, 7 dan T4 Bab 4, 5, 6). Perlu animasi-alat.js dan animasi-graf-t2.js (ALAT.pena).
(function (G) {
  const { sel, lp, nm, f1, pena } = G.ALAT; if (!pena) return;
  const { T, L, pensel, pembaris } = pena, W = 480, WN = { BIRU: '#1d4fa3', MERAH: '#c2185b', HITAM: '#1c1a19', HIJAU: '#0b7a3b', JINGGA: '#e07b00', PERANG: '#a85400' };
  const bul = v => Math.round(v * 1e6) / 1e6;
  // Kertas graf: ukuran dalam petak kecil (1 petak = 2 mm). ki, ka, at, bw = jidar kiri, kanan, atas, bawah; X, Y = panjang paksi
  function graf({ ki = 9, ka = 5, at = 7, bw = 11, X, Y, Y0 = 0, X0 = 0 }) {
    const s = W / (ki + X0 + X + ka), H = Math.round((at + Y + Y0 + bw) * s), ox = (ki + X0) * s, oy = (at + Y) * s, px = k => ox + k * s, py = k => oy - k * s; let a = '', b = '', c = '';
    for (let i = -(ki + X0); i <= X + ka; i++) { const p = `M${f1(px(i))} 0V${H}`; i % 10 === 0 ? c += p : i % 5 === 0 ? b += p : a += p; } for (let i = -(bw + Y0); i <= Y + at; i++) { const p = `M0 ${f1(py(i))}H${W}`; i % 10 === 0 ? c += p : i % 5 === 0 ? b += p : a += p; }
    const kertas = `<rect width="${W}" height="${H}" fill="#fdfefa"/><path d="${a}" stroke="#bfe0ea" stroke-width=".7"/><path d="${b}" stroke="#9fd0df" stroke-width=".9"/><path d="${c}" stroke="#5fadc6" stroke-width="1.3"/>`;
    return { s, H, ox, oy, px, py, X, Y, X0, Y0, kertas, cm: 5 * s, atasY: at };
  }
  const kurung = (a, b, p, t, o, tegak) => { if (o <= 0) return ''; const d = tegak ? `M${f1(p)} ${f1(a)}h7V${f1(b)}h-7` : `M${f1(a)} ${f1(p)}v-7H${f1(b)}v7`, m = (a + b) / 2; return `<g opacity="${f1(o)}"><path d="${d}" fill="none" stroke="${WN.JINGGA}" stroke-width="3"/>${tegak ? T(p + 14, m + 6, t, WN.PERANG, 18, 'start') : T(Math.max(8, a), p - 14, t, WN.PERANG, 18, 'start')}</g>`; };
  // paksi mengufuk. tik: [[petak, label]]; pulang [lukisan, alat]
  function paksiX(R, t, kini, { tik, nama, krg, dua, kecil, namaDi }) {
    if (t <= 0) return ['', '']; const y = R.oy, q = sel(t, .06, .45), xa = R.X0 ? R.px(-R.X0) - 8 : R.ox, xb = W - 11, xe = lp(xa, xb, q); let g = L(xa, y, xe, y, WN.HITAM, 2.3) + (q >= 1 ? `<path d="M${W - 3} ${f1(y)}l-12 -5v10z" fill="${WN.HITAM}"/>` : ''), al = '';
    tik.forEach(([k, l], i) => { const o = sel(t, .48 + .32 * i / tik.length, .54 + .32 * i / tik.length); if (o > 0) g += L(R.px(k), y - 4, R.px(k), y + 6 + (dua && i % 2 ? 14 : 0), WN.HITAM, 1.8) + T(R.px(k), y + 23 + (dua && i % 2 ? 16 : 0), l, WN.HITAM, kecil || 15.5, 'middle', o); });
    g += namaDi === 'hujung' ? T(W - 9, y - 12, nama, WN.HITAM, 18, 'middle', q >= 1 ? 1 : 0) : T((R.ox + W) / 2, y + (dua ? 60 : 47), nama, WN.HITAM, 17, 'middle', sel(t, .84, .93));
    if (kini) { const o = 1 - sel(t, .45, .52); al = pembaris(xa, y, xb - xa, 0, R.cm, o) + pensel(xe, y, o); if (krg) al += kurung(R.px(krg[0]), R.px(krg[1]), y - 12, krg[2], sel(t, .86, .95)); } return [g, al];
  }
  function paksiY(R, t, kini, { tik, nama, krg, kecil, namaDi, O }) {
    if (t <= 0) return ['', '']; const x = R.ox, q = sel(t, .06, .42), ya = R.Y0 ? R.py(-R.Y0) + 8 : R.oy, yb = 13, ye = lp(ya, yb, q); let g = L(x, ya, x, ye, WN.HITAM, 2.3) + (q >= 1 ? `<path d="M${f1(x)} 3l-5 12h10z" fill="${WN.HITAM}"/>` : ''), al = '';
    tik.forEach(([k, l], i) => { const o = sel(t, .45 + .35 * i / tik.length, .51 + .35 * i / tik.length); if (o > 0) g += L(x - 5, R.py(k), x + 4, R.py(k), WN.HITAM, 1.8) + T(x - 8, R.py(k) + 6, l, WN.HITAM, kecil || 16, 'end', o); });
    if (O !== undefined) g += T(x - 8, R.oy + 17, O, WN.HITAM, 16, 'end', sel(t, .42, .5)); g += T(x + 12, 18, nama, WN.HITAM, namaDi === 'hujung' ? 18 : 17, 'start', sel(t, .84, .93));
    if (kini) { const o = 1 - sel(t, .42, .49); al = pembaris(x, ya, ya - yb, -90, R.cm, o) + pensel(x, ye, o); if (krg) al += kurung(R.py(krg[0]), R.py(krg[1]), x + 10, krg[2], sel(t, .86, .95), true); } return [g, al];
  }
  const pangkah = (a, b, t, w = WN.HITAM, r = 6) => (t > 0 ? L(a - r, b - r, a - r + 2 * r * Math.min(1, t * 2), b - r + 2 * r * Math.min(1, t * 2), w, 2.4) : '') + (t > .5 ? L(a + r, b - r, a + r - 2 * r * (t * 2 - 1), b - r + 2 * r * (t * 2 - 1), w, 2.4) : '');
  const kad = (x, y, w, h) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="14" fill="#fffdf5" stroke="#e5b04a" stroke-width="3"/>`;
  const tag = (x, y, t, o, sz = 18) => { if (o <= 0) return ''; const w = t.length * sz * .57 + 16; x = Math.max(w / 2 + 3, Math.min(W - w / 2 - 3, x)); return `<g opacity="${f1(o)}"><rect x="${f1(x - w / 2)}" y="${f1(y - 15)}" width="${f1(w)}" height="29" rx="6" fill="#ffe066" stroke="#7a5b00"/><text x="${f1(x)}" y="${f1(y + 6)}" text-anchor="middle" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-weight="800" font-size="${sz}" fill="#1c1a19">${t}</text></g>`; };
  // anak panah putus-putus, sebahagian o
  const panah = (x1, y1, x2, y2, o, w = WN.HIJAU) => { if (o <= 0) return ''; const X = lp(x1, x2, o), Y = lp(y1, y2, o), h = Math.atan2(y2 - y1, x2 - x1), q = d => `${f1(X - Math.cos(h + d) * 13)} ${f1(Y - Math.sin(h + d) * 13)}`; return Math.hypot(X - x1, Y - y1) < 3 ? '' : L(x1, y1, X, Y, w, 3.3, 'stroke-dasharray="7 6"') + `<path d="M${f1(X)} ${f1(Y)}L${q(.42)}L${q(-.42)}Z" fill="${w}"/>`; };
  // kanta pembesar pada (cx, cy), dilukis di (kx, ky)
  const kanta = (id, cx, cy, kx, ky, r = 70, z = 2.2) => `<clipPath id="${id}c"><circle cx="${f1(kx)}" cy="${f1(ky)}" r="${r}"/></clipPath><circle cx="${f1(kx)}" cy="${f1(ky)}" r="${r + 3}" fill="#fff" stroke="#3b3533" stroke-width="6"/><g clip-path="url(#${id}c)"><use href="#${id}" transform="translate(${f1(kx - z * cx)} ${f1(ky - z * cy)}) scale(${z})"/></g><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r / z)}" fill="none" stroke="#3b3533" stroke-width="1.6" stroke-dasharray="4 4" opacity=".7"/>`;
  // jadual HTML di atas lukisan. baris: [{ h, v: [], ada(i), on(i) }]
  const jadual = baris => `<table class="gj gj-k${baris[0].v.length > 8 ? ' gj-kk gj-k3' : baris[0].v.length > 7 ? ' gj-kk' : ''}"><tbody>${baris.map(b => `<tr><th class="gj-l">${b.h}</th>${b.v.map((v, i) => { const a = !b.ada || b.ada(i); return `<td class="${b.on && b.on(i) ? 'on' : ''}${a ? '' : ' ko'}">${a ? v : '?'}</td>`; }).join('')}</tr>`).join('')}</tbody></table>`;
  const barisKad = (B, u, y0, { x = 50, w = 380, sz = 23, jr = 38, tajuk } = {}) => { const h = B.length * jr + (tajuk ? 58 : 26); return kad(x, y0, w, h) + (tajuk ? T(x + w / 2, y0 + 30, tajuk, '#7a4300', 21) : '') + B.map((q, k) => T(x + w / 2, y0 + (tajuk ? 68 : 40) + k * jr, q, k === B.length - 1 ? WN.MERAH : WN.HITAM, sz, 'middle', sel(u, .05 + k * .75 / B.length, .05 + (k + .6) * .75 / B.length))).join(''); };
  const kosong = H => T(W / 2, H / 2 - 6, 'Kertas graf', '#3b7f95', 26) + T(W / 2, H / 2 + 24, '1 petak besar = 2 cm = 10 petak kecil', '#3b7f95', 18);
  // sambung tab baharu pada animasi sedia ada
  function sambung(asal, BN, D, { tab, nama, langkah, ingat, nota, sebut, tarikan, kunciTarikan, rujukan }) {
    const K = asal.K, lama = { bina: K.bina, panel: K.panel, sebut: K.sebut }; K.baca = true; K.tab.unshift(...tab); if (rujukan) K.rujukan = rujukan;
    for (const t in BN) K.kes[t] = D[t].map((q, n) => ({ l: q.l, s: q.r, z: { n } }));
    K.bina = (t, z) => BN[t] ? BN[t](z) : lama.bina(t, z);
    K.panel = (t, z, A, B) => { if (!BN[t]) return lama.panel(t, z, A, B); const q = D[t][z.n]; return `<div class="tx-huraian"><small>${q.r}</small><b>${q.l}</b></div><div class="tx-ingat"><b>${langkah[t].length} langkah ${nama[t]}</b><br>${langkah[t].map((c, i) => `${i + 1}. ${c}`).join('<br>')}</div><div class="tx-ingat"><b>Ingat:</b> ${ingat[t]}</div>${q.nota ? `<div class="tx-ingat">${nota[q.nota] || B.kaya(q.nota)}</div>` : ''}`; };
    K.sebut = s => { const a = lama.sebut ? lama.sebut(s) : s; return sebut ? sebut(a) : a; };
    const Q = G.TARIKAN_DATA && G.TARIKAN_DATA[kunciTarikan]; if (Q) Object.assign(Q, tarikan);
  }
  G.ALAT.lk = { W, WN, T, L, pensel, pembaris, bul, graf, kurung, paksiX, paksiY, pangkah, kad, tag, panah, kanta, jadual, barisKad, kosong, sambung };
})(typeof window !== 'undefined' ? window : globalThis);
