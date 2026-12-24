// Rajah nota Matematik Tingkatan 5. Setiap rajah dilukis dengan SVG dan dikira daripada nilai sebenar.
// Dipanggil oleh nota.js melalui medan "f" dalam nota-t5.json, contohnya "f":"ubahLangsung".
(function () {
  const G = '#3b302a', r1 = v => Math.round(v * 10) / 10, RAD = Math.PI / 180;
  const svg = (w, h, label, x) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${x}</svg>`;
  // Teks: z saiz, a jajaran, c warna, b tebal
  const tk = (x, y, s, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${o.z || 14}" text-anchor="${o.a || 'middle'}" font-weight="${o.b || 600}" fill="${o.c || G}" stroke="none"${o.t ? ` transform="${o.t}"` : ''}>${s}</text>`;
  const CC = 'currentColor';
  const g = (d, o = {}) => `<path d="${d}"${o.c ? ` stroke="${o.c}"` : ''}${o.w ? ` stroke-width="${o.w}"` : ''}${o.f ? ` fill="${o.f}"` : ''}${o.fo ? ` fill-opacity="${o.fo}"` : ''}${o.p ? ` stroke-dasharray="${o.p}"` : ''}${o.s ? ' stroke="none"' : ''}/>`;
  const ln = (a, b, c, d, o) => g(`M${r1(a)} ${r1(b)}L${r1(c)} ${r1(d)}`, o);
  const poli = (P, o) => g('M' + P.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z', o);
  const garis = (P, o) => g('M' + P.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L'), o);
  const titik = (x, y, r = 4.5, c = CC) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}" stroke="none"/>`;
  // Anak panah dari (a,b) ke (c,d)
  const panah = (a, b, c, d, o = {}) => {
    const t = Math.atan2(d - b, c - a), h = o.h || 8, k = o.c || G;
    const kep = (x, y, u) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - h * Math.cos(u - .45))} ${r1(y - h * Math.sin(u - .45))}L${r1(x - h * Math.cos(u + .45))} ${r1(y - h * Math.sin(u + .45))}Z" fill="${k}" stroke="${k}" stroke-width="1"/>`;
    return ln(a, b, c, d, { ...o, c: k }) + kep(c, d, t) + (o.dua ? kep(a, b, t + Math.PI) : '');
  };
  const lengkok = (cx, cy, r, a, b, o) => { const n = Math.max(6, Math.ceil(Math.abs(b - a) / 5)), P = []; for (let i = 0; i <= n; i++) { const t = (a + (b - a) * i / n) * RAD; P.push([cx + r * Math.cos(t), cy - r * Math.sin(t)]); } return garis(P, o); };
  const paksi = (x0, y0, x1, y1) => panah(x0, y0, x1, y0, { h: 7 }) + panah(x0, y0, x0, y1, { h: 7 });
  // Tanda sisi sama (n sengkang di tengah sisi) dan tanda sudut (n lengkok di bucu)
  const sengkang = (A, B, n, o = {}) => { const t = Math.atan2(B[1] - A[1], B[0] - A[0]), mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, k = o.k || 6; let s = ''; for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * 4.5, x = mx + d * Math.cos(t), y = my + d * Math.sin(t); s += ln(x - k * Math.sin(t), y + k * Math.cos(t), x + k * Math.sin(t), y - k * Math.cos(t), { c: o.c || CC, w: 2 }); } return s; };
  const sudut = (V, A, B, n, r = 13) => { let a = Math.atan2(V[1] - A[1], A[0] - V[0]) / RAD, b = Math.atan2(V[1] - B[1], B[0] - V[0]) / RAD, d = b - a; while (d > 180) d -= 360; while (d < -180) d += 360; let s = ''; for (let i = 0; i < n; i++) s += lengkok(V[0], V[1], r + i * 4.5, a, a + d, { c: CC, w: 2 }); return s; };
  // Matriks 2 × n dengan kurungan
  const kurung = (x0, x1, y0, y1) => g(`M${x0 + 9} ${y0}C${x0} ${y0 + 14} ${x0} ${y1 - 14} ${x0 + 9} ${y1}M${x1 - 9} ${y0}C${x1} ${y0 + 14} ${x1} ${y1 - 14} ${x1 - 9} ${y1}`, { w: 2.4 });
  const keluk = (f, a, b, X, Y, o) => { const P = []; for (let i = 0; i <= 90; i++) { const x = a + (b - a) * i / 90; P.push([X(x), Y(f(x))]); } return garis(P, o); };
  // Pecahan bertingkat dalam rajah
  const pec = (x, y, a, b, w, o = {}) => tk(x, y - 6, a, o) + ln(x - w / 2, y, x + w / 2, y, { c: o.c || G, w: 1.8 }) + tk(x, y + (o.z || 14) + 1, b, o);

  // Data ogif dan histogram: kelas 11–20 (2), 21–30 (5), 31–40 (3)

  // T4 Bab 2: bentuk lazim asas 5. atas = nombor kecil [teks, lajur], potong = palang pada digit yang dipinjam
  const lazim = (label, as, atas, A, op, B, C, nota, potong) => {
    const X = i => 32 + i * 36, H = '#0f6e6a', mula = D => 4 - D.length, b = (y, D, o) => D.map((d, i) => tk(X(mula(D) + i), y, d, { z: 23, b: 800, ...o })).join(''), bw = (y, c) => tk(160, y, as, { z: 13, b: 700, ...(c ? { c } : {}) });
    return svg(300, 146, label, atas.map(([t, i]) => tk(X(mula(A) + i), 18, t, { z: 14, b: 800, c: CC })).join('') + b(48, A) + (potong ? A.map((_, i) => ln(X(mula(A) + i) - 9, 48, X(mula(A) + i) + 9, 32, { c: CC, w: 1.8 })).join('') : '') + b(82, B) + tk(18, 82, op, { z: 23, b: 800 }) + bw(52) + bw(86)
      + ln(12, 94, 168, 94) + b(122, C, { c: H }) + bw(126, H) + tk(188, 34, 'Lajur kanan:', { a: 'start', z: 14, b: 800, c: CC }) + nota.flat().map((t, i) => tk(188, 56 + i * 21, t, { a: 'start', z: 15, b: 700 })).join(''));
  };

  const R = {
    // ---------- T4 Bab 1 Paksi simetri: y = x² − 6x + 5 dan y = −x² + 6x − 5, punca 1 dan 5, paksi x = 3 ----------
    paksiSimetri() {
      const s = (x0, a, atas) => {
        const X = x => x0 + 14 + x * 19, Y = y => 112 - y * 13, f = x => a * (x - 1) * (x - 5), BR = '#0f6e6a';
        return tk(x0 + 71, 16, atas, { z: 15, b: 800 }) + panah(x0 + 2, Y(0), x0 + 138, Y(0), { h: 6 }) + tk(x0 + 138, Y(0) + 16, 'x', { z: 13, a: 'end' })
          + ln(X(3), 44, X(3), 178, { c: BR, w: 2.4, p: '6 5' }) + tk(X(3), 38, 'paksi simetri', { z: 13, b: 700, c: BR })
          + keluk(f, .55, 5.45, X, Y, { c: CC, w: 3.4 })
          + sengkang([X(1), Y(0)], [X(3), Y(0)], 2, { k: 5 }) + sengkang([X(3), Y(0)], [X(5), Y(0)], 2, { k: 5 })
          + titik(X(1), Y(0), 5) + titik(X(5), Y(0), 5) + titik(X(3), Y(f(3)), 5, BR)
          + tk(X(1) - 9, Y(0) + (a > 0 ? 18 : -9), '1', { b: 800 }) + tk(X(5) + 10, Y(0) + (a > 0 ? 18 : -9), '5', { b: 800 }) + tk(X(3), 194, 'x = 3', { z: 15, b: 800, c: BR });
      };
      return svg(300, 202, 'Dua graf kuadratik dengan pintasan-x 1 dan 5. Garis putus-putus x = 3 ialah paksi simetri, di tengah-tengah dua pintasan-x dan melalui titik minimum atau maksimum', s(4, 1, 'a &gt; 0') + s(154, -1, 'a &lt; 0'));
    },
    // ---------- T4 Bab 1: rajah lain ----------
    bentukAm() {
      const W = ['#8c1d2c', '#0f6e6a', '#a35a00'], P = [[62, 'a = 2'], [150, 'b = −3'], [240, 'c = 1']];
      return svg(300, 122, 'Dalam 2x² − 3x + 1, a ialah 2, b ialah −3 dan c ialah 1', tk(62, 44, '<tspan fill="' + W[0] + '">2</tspan>x²', { z: 30, b: 800 }) + tk(150, 44, '<tspan fill="' + W[1] + '">− 3</tspan>x', { z: 30, b: 800 }) + tk(240, 44, '+ 1', { z: 30, b: 800, c: W[2] })
        + P.map(([x, t], i) => panah(x, 84, x, 58, { c: W[i], h: 7 }) + tk(x, 106, t, { z: 18, b: 800, c: W[i] })).join(''));
    },
    senyumSedih() {
      const H = '#0f6e6a', U = '#a35a00';
      const s = (x0, a, n, t) => { const Y = a > 0 ? y => 118 - y * 62 : y => 56 - y * 62; return tk(x0, 18, n, { z: 16, b: 800 }) + keluk(x => a * x * x, -1.05, 1.05, x => x0 + x * 48, Y, { c: CC, w: 3.6 }) + titik(x0, Y(0), 5.5, H) + tk(x0, a > 0 ? 142 : 44, t, { z: 14, b: 700, c: H }); };
      const X = x => 116 + x * 48, q = (k, m, c) => keluk(x => k * x * x, -m, m, X, y => 92 - y * 20, { c, w: 3.4 });
      return svg(300, 152, 'a lebih daripada 0: graf senyum dengan titik minimum. a kurang daripada 0: graf sedih dengan titik maksimum', s(76, 1, 'a &gt; 0', 'titik minimum') + s(224, -1, 'a &lt; 0', 'titik maksimum'))
        + svg(300, 186, 'y = 3x² lebih tirus daripada y = x², dan y = −3x² ialah y = 3x² yang terbalik', ln(20, 92, 212, 92, { w: 1.6 }) + ln(116, 6, 116, 180, { w: 1.6 }) + q(1, 2, H) + q(3, 1.17, CC) + q(-3, 1.17, U)
        + tk(222, 26, 'y = x²', { a: 'start', b: 800, z: 15, c: H }) + tk(222, 58, 'y = 3x²', { a: 'start', b: 800, z: 15, c: CC }) + tk(222, 160, 'y = −3x²', { a: 'start', b: 800, z: 15, c: U }) + ln(170, 52, 216, 53, { c: CC, w: 1.4, p: '3 4' }) + ln(170, 156, 216, 155, { c: U, w: 1.4, p: '3 4' }));
    },
    pintasanY() {
      const X = x => 110 + x * 42, Y = y => 116 - y * 19, W = ['#0f6e6a', CC, '#a35a00'];
      return svg(300, 186, 'Graf y = x² + 2, y = x² dan y = x² − 2 memotong paksi-y pada 2, 0 dan −2', panah(14, Y(0), 212, Y(0), { h: 7 }) + panah(110, 180, 110, 8, { h: 7 }) + tk(210, Y(0) + 17, 'x') + tk(98, 18, 'y')
        + [2, 0, -2].map((c, i) => keluk(x => x * x + c, -1.75, 1.75, X, Y, { c: W[i], w: 3.2 }) + titik(110, Y(c), 5.5, W[i]) + tk(192, Y(3.06 + c) + 5, ['y = x² + 2', 'y = x²', 'y = x² − 2'][i], { a: 'start', b: 800, z: 15, c: W[i] })).join('')
        + tk(119, Y(2) - 9, '2', { a: 'start', b: 800, c: W[0] }) + tk(100, Y(-2) + 13, '−2', { a: 'end', b: 800, c: W[2] }));
    },
    bilPunca() {
      const s = (x0, k, t) => panah(x0 - 44, 82, x0 + 45, 82, { h: 6 }) + keluk(x => x * x, -1, 1, x => x0 + x * 34, y => 82 + k - y * (k + 62), { c: CC, w: 3.4 }) + (k > 0 ? [-1, 1].map(d => titik(x0 + d * 34 * Math.sqrt(k / (k + 62)), 82, 5.5, '#0f6e6a')).join('') : k ? '' : titik(x0, 82, 5.5, '#0f6e6a')) + tk(x0, 136, t, { b: 800, z: 14 });
      return svg(300, 146, 'Graf memotong paksi-x di dua titik: 2 punca. Menyentuh di satu titik: 1 punca. Tidak menyentuh: tiada punca', s(50, 28, '2 punca') + s(150, 0, '1 punca') + s(250, -24, 'tiada punca'));
    },
    darabSilang() {
      const H = '#0f6e6a', o = { z: 20, b: 800 };
      return svg(300, 172, 'Darab silang bagi x² − 5x + 6: x dengan −2 dan x dengan −3, jumlah −5x', tk(40, 42, 'x', o) + tk(40, 92, 'x', o) + tk(130, 42, '−2', { ...o, c: CC }) + tk(130, 92, '−3', { ...o, c: CC })
        + ln(56, 42, 108, 80, { c: H }) + ln(56, 80, 108, 42, { c: H }) + tk(246, 42, '−2x', o) + tk(246, 92, '−3x', o) + ln(18, 108, 278, 108)
        + tk(40, 134, 'x²', { ...o, c: H }) + tk(130, 134, '+6', { ...o, c: H }) + tk(246, 134, '−5x', { ...o, c: H }) + tk(150, 164, 'x² − 5x + 6 = (x − 2)(x − 3)', { z: 16, b: 800, c: CC }));
    },
    lakarGraf() { // y = x² − 6x + 5
      const X = x => 48 + x * 36, Y = y => 138 - y * 17, H = '#0f6e6a', o = { b: 800, z: 14 };
      return svg(300, 236, 'Lakaran y = x² − 6x + 5: pintasan-y (0, 5), punca 1 dan 5, titik minimum (3, −4)', panah(14, Y(0), 292, Y(0), { h: 7 }) + panah(X(0), 228, X(0), 10, { h: 7 }) + tk(288, Y(0) + 18, 'x') + tk(X(0) + 14, 20, 'y') + tk(X(0) - 9, Y(0) + 16, 'O')
        + ln(X(3), Y(6), X(3), Y(-4.6), { c: H, p: '6 5' }) + keluk(x => x * x - 6 * x + 5, -.3, 6.3, X, Y, { c: CC, w: 3.6 })
        + [[0, 5], [1, 0], [5, 0], [3, -4]].map(([x, y]) => titik(X(x), Y(y), 5.5, H)).join('')
        + tk(X(0) + 13, Y(5) + 3, '(0, 5)', { ...o, a: 'start' }) + tk(X(1) + 10, Y(0) - 9, '1', o) + tk(X(5) - 10, Y(0) - 9, '5', o) + tk(X(3), Y(-4) + 25, '(3, −4)', o) + tk(X(3), Y(6) - 7, 'y = x² − 6x + 5', { ...o, z: 15, c: CC }));
    },
    // ---------- T4 Bab 2 Asas nombor ----------
    digitAsas() {
      const W = ['#8c1d2c', '#0f6e6a', '#a35a00', '#2f56a6'];
      return svg(300, 138, 'Asas 2 guna digit 0 dan 1. Asas 5 guna 0 hingga 4. Asas 8 guna 0 hingga 7. Asas 10 guna 0 hingga 9', [2, 5, 8, 10].map((b, i) => { const y = 6 + i * 33; let s = tk(2, y + 19, 'Asas ' + b, { a: 'start', b: 800, c: W[i] }); for (let d = 0; d < b; d++) s += `<rect x="${66 + d * 23.2}" y="${y}" width="21" height="27" rx="5" fill="${W[i]}" fill-opacity="${d === b - 1 ? 1 : .14}" stroke="${W[i]}" stroke-width="1.4"/>` + tk(76.5 + d * 23.2, y + 19, d, { b: 800, c: d === b - 1 ? '#fff' : G }); return s; }).join(''));
    },
    nilaiTempat5() { // blok asas 5: 25, 5, 1
      const kotak = (x, y, l, t) => { let s = ''; for (let i = 0; i < l; i++) for (let j = 0; j < t; j++) s += `<rect x="${x + i * 14}" y="${y + j * 14}" width="14" height="14" fill="currentColor" fill-opacity=".22" stroke="currentColor" stroke-width="1.5"/>`; return s; };
      const L = [[62, '5²', '25'], [160, '5¹', '5'], [246, '5⁰', '1']];
      return svg(300, 148, 'Blok asas 5: 5 kuasa 2 ialah 25 petak, 5 kuasa 1 ialah 5 petak, 5 kuasa 0 ialah 1 petak. Setiap tempat 5 kali ganda tempat di kanannya', kotak(27, 8, 5, 5) + kotak(153, 8, 1, 5) + kotak(239, 64, 1, 1)
        + L.map(([x, a, b]) => tk(x, 104, a, { z: 19, b: 800, c: CC }) + tk(x, 124, '= ' + b, { z: 16, b: 800 })).join('') + panah(232, 134, 176, 134, { h: 6, c: '#0f6e6a' }) + tk(204, 146, '× 5', { z: 13, b: 800, c: '#0f6e6a' }) + panah(146, 134, 78, 134, { h: 6, c: '#0f6e6a' }) + tk(112, 146, '× 5', { z: 13, b: 800, c: '#0f6e6a' }));
    },
    keAsas10() { // 341₇ = 176, Contoh 4(b)
      const X = [128, 194, 260], H = '#0f6e6a', b = (y, n, A, o) => tk(4, y, n, { a: 'start', z: 13, b: 700 }) + A.map((v, i) => tk(X[i], y, v, { z: 18, b: 800, ...o })).join('');
      return svg(300, 156, '341 asas 7: 3 darab 49, 4 darab 7, 1 darab 1, jumlah 176', `<rect x="96" y="4" width="198" height="94" rx="8" stroke="${G}" stroke-width="1.6"/>` + ln(161, 4, 161, 98, { w: 1.4 }) + ln(227, 4, 227, 98, { w: 1.4 }) + ln(96, 34, 294, 34, { w: 1.4 }) + ln(96, 66, 294, 66, { w: 1.4 })
        + b(25, 'Nilai tempat', [49, 7, 1], { c: H }) + b(56, 'Digit', [3, 4, 1], { c: CC }) + b(88, 'Darab', [147, 28, 1]) + tk(194, 122, '147 + 28 + 1 = 176', { z: 18, b: 800 }) + tk(194, 148, '341₇ = 176₁₀', { z: 18, b: 800, c: CC }));
    },
    bahagiBaki() { // 105 → 126₉, Contoh 6
      const R = [[105, null], [11, 6], [1, 2], [0, 1]], H = '#0f6e6a', y = i => 40 + i * 32;
      return svg(300, 180, '105 dibahagi 9 berulang kali: baki 6, 2, 1. Baca dari bawah ke atas: 126 asas 9', tk(172, 16, 'baki', { z: 14, b: 800, c: CC }) + R.map(([n, b], i) => (i < 3 ? tk(70, y(i), '9', { z: 18, b: 700, c: H }) + g(`M86 ${y(i) - 18}V${y(i) + 8}H142`, { w: 1.8 }) : '') + tk(116, y(i), n, { z: 19, b: 800 }) + (b === null ? '' : tk(172, y(i), b, { z: 19, b: 800, c: CC }))).join('')
        + panah(200, y(3), 200, y(1) - 18, { c: CC, w: 2.6 }) + tk(212, y(2) - 4, 'baca dari', { a: 'start', z: 14, b: 700 }) + tk(212, y(2) + 14, 'bawah', { a: 'start', z: 14, b: 700 }) + tk(150, 172, '105₁₀ = 126₉', { z: 18, b: 800, c: CC }));
    },
    singgah10() { // 253₆ → 105 → 126₉, Contoh 6
      const k = (x, w, a, b, c) => `<rect x="${x}" y="30" width="${w}" height="54" rx="10" fill="${c}" fill-opacity=".12" stroke="${c}"/>` + tk(x + w / 2, 53, a, { z: 19, b: 800, c }) + tk(x + w / 2, 74, b, { z: 13, b: 700 });
      return svg(300, 112, '253 asas 6 ditukar kepada 105 asas 10, kemudian kepada 126 asas 9', k(2, 70, '253₆', 'asas 6', '#0f6e6a') + k(115, 70, '105₁₀', 'asas 10', '#8c1d2c') + k(228, 70, '126₉', 'asas 9', '#a35a00') + panah(76, 57, 111, 57) + panah(189, 57, 224, 57) + tk(94, 20, 'darab, tambah', { z: 13, b: 700 }) + tk(207, 104, 'bahagi, baki', { z: 13, b: 700 }));
    },
    duaKeLapan() { // 110111₂ = 67₈, Contoh 8(a)
      const D = [1, 1, 0, 1, 1, 1], N = [4, 2, 1, 4, 2, 1], X = i => 38 + i * 38 + (i > 2 ? 34 : 0);
      return svg(300, 156, '110111 asas 2 dikumpul tiga-tiga: 110 ialah 6 dan 111 ialah 7, jadi 67 asas 8', D.map((d, i) => { const c = i < 3 ? '#0f6e6a' : '#8c1d2c'; return tk(X(i), 16, N[i], { z: 14, b: 700 }) + `<rect x="${X(i) - 16}" y="24" width="32" height="36" rx="6" fill="${c}" fill-opacity="${d ? .2 : .05}" stroke="${c}"/>` + tk(X(i), 49, d, { z: 20, b: 800, c }); }).join('')
        + [[1, '4 + 2 = 6', '#0f6e6a'], [4, '4 + 2 + 1 = 7', '#8c1d2c']].map(([i, t, c]) => g(`M${X(i) - 52} 68v8H${X(i) + 52}v-8`, { c, w: 2 }) + tk(X(i), 98, t, { z: 18, b: 800, c })).join('') + tk(150, 138, '110111₂ = 67₈', { z: 20, b: 800 }));
    },
    tambahAsas() { // 673₈ + 175₈ = 1070₈, Contoh 10(b)
      return lazim('673₈ tambah 175₈ sama dengan 1070₈, dengan 1 dibawa ke kiri dua kali', '8', [['1', 0], ['1', 1]], [6, 7, 3], '+', [1, 7, 5], [1, 0, 7, 0], [['3 + 5 = 8', '8 = 10₈'], ['tulis 0,', 'bawa 1']]);
    },
    tolakAsas() { // 372₈ − 77₈ = 273₈, Contoh 11(c)
      return lazim('372₈ tolak 77₈ sama dengan 273₈, dengan meminjam 8 dua kali', '8', [['2', 0], ['6+8', 1], ['2+8', 2]], [3, 7, 2], '−', [7, 7], [2, 7, 3], [['2 tak cukup,', 'pinjam 8'], ['8 + 2 = 10', '10 − 7 = 3']], true);
    },
    // ---------- Bab 1 Ubahan ----------
    ubahLangsung() { // m/s 2: 5 cawan beras → 10 hidangan, 10 cawan → 20 hidangan
      const X = x => 46 + x * 19, Y = y => 150 - y * 5.9;
      return svg(300, 186, 'Graf bilangan hidangan melawan cawan beras: garis lurus melalui asalan, 5 cawan 10 hidangan dan 10 cawan 20 hidangan', paksi(46, 150, 292, 10)
        + [[5, 10], [10, 20]].map(([x, y]) => ln(X(x), Y(0), X(x), Y(y), { p: '4 5', w: 1.6 }) + ln(X(0), Y(y), X(x), Y(y), { p: '4 5', w: 1.6 }) + tk(X(x), 168, x) + tk(38, Y(y) + 5, y, { a: 'end' })).join('')
        + ln(X(0), Y(0), X(11.4), Y(22.8), { c: CC, w: 3.4 }) + titik(X(5), Y(10), 5.5) + titik(X(10), Y(20), 5.5)
        + tk(38, 163, 'O', { a: 'end' }) + tk(56, 20, 'hidangan, y', { a: 'start' }) + tk(296, 183, 'cawan beras, x', { a: 'end' }) + tk(X(7.6), Y(5), 'y = 2x', { z: 17, b: 800, c: CC }));
    },
    ubahKuasa() { // y = x² : lengkung lawan garis lurus
      const s = (x0, f, nama, xs) => paksi(x0, 108, x0 + 116, 8) + keluk(f, 0, 1, x => x0 + x * 98, y => 108 - y * 88, { c: CC, w: 3.4 }) + tk(x0 - 8, 18, 'y') + tk(x0 + 112, 126, xs) + tk(x0 - 9, 122, 'O') + tk(x0 + 54, 146, nama, { b: 700 });
      return svg(300, 156, 'Bagi y = kx², graf y melawan x ialah lengkung, graf y melawan x² ialah garis lurus melalui asalan', s(24, x => x * x, 'lengkung', 'x') + s(176, x => x, 'garis lurus', 'x²'));
    },
    ubahSongsang() { // Mobilisasi Minda 5, m/s 17: xy = 48
      const X = x => 46 + x * 34, Y = y => 142 - y * 4.6;
      return svg(300, 180, 'Graf songsang xy = 48: 2 pintu dibuka ambil 24 minit, 6 pintu dibuka ambil 8 minit', paksi(46, 142, 292, 8)
        + [[2, 24], [6, 8]].map(([x, y]) => ln(X(x), Y(0), X(x), Y(y), { p: '4 5', w: 1.6 }) + ln(X(0), Y(y), X(x), Y(y), { p: '4 5', w: 1.6 }) + tk(X(x), 160, x) + tk(38, Y(y) + 5, y, { a: 'end' })).join('')
        + keluk(x => 48 / x, 1.8, 7, X, Y, { c: CC, w: 3.4 }) + titik(X(2), Y(24), 5.5) + titik(X(6), Y(8), 5.5)
        + tk(38, 156, 'O', { a: 'end' }) + tk(X(2.3), 18, 'masa keluar (minit), y', { a: 'start' }) + tk(296, 176, 'bilangan pintu dibuka, x', { a: 'end' }) + tk(X(3.6), Y(15), 'xy = 48 (tetap)', { z: 16, b: 800, c: CC, a: 'start' }));
    },
    songsangKuasa() { // y = k/x² lawan 1/x²
      const s = (x0, f, a, nama) => paksi(x0, 108, x0 + 116, 8) + keluk(f, a, 1, x => x0 + x * 98, y => 108 - y * 88, { c: CC, w: 3.4 }) + tk(x0 - 8, 18, 'y') + tk(x0 - 9, 122, 'O') + tk(x0 + 50, 150, nama, { b: 700 });
      return svg(300, 160, 'Bagi y = k/x², graf y melawan x ialah lengkung, graf y melawan 1/x² ialah garis lurus dari asalan', s(24, x => .1 / (x * x), .316, 'lengkung') + tk(136, 126, 'x') + s(176, x => x, 0, 'garis lurus') + pec(288, 124, '1', 'x²', 18));
    },
    gabungUbahan() {
      return svg(300, 118, 'y = kx/z: x di atas garis pecahan berubah secara langsung, z di bawah garis berubah secara songsang', tk(20, 68, 'y =', { z: 28, a: 'start', b: 700 })
        + tk(94, 48, 'k', { z: 28, b: 700 }) + tk(114, 48, 'x', { z: 28, b: 800, c: CC }) + ln(76, 59, 130, 59, { w: 3 }) + tk(103, 88, 'z', { z: 28, b: 800, c: CC })
        + panah(168, 40, 134, 40, { c: CC }) + tk(175, 38, 'atas garis', { a: 'start', z: 13.5 }) + tk(175, 55, 'langsung', { a: 'start', z: 16, b: 800, c: CC })
        + panah(168, 82, 134, 82, { c: CC }) + tk(175, 80, 'bawah garis', { a: 'start', z: 13.5 }) + tk(175, 97, 'songsang', { a: 'start', z: 16, b: 800, c: CC }));
    },
    // ---------- Bab 2 Matriks ----------
    matPeringkat() {
      const X = [138, 184, 230], Y = [62, 100], N = [[16, 18, 11], [5, 10, 4]];
      return svg(300, 164, 'Matriks 2 baris dan 3 lajur, peringkat 2 × 3', kurung(108, 260, 40, 114)
        + N.map((b, i) => b.map((v, j) => tk(X[j], Y[i], v, { z: 22, b: 700 })).join('')).join('')
        + tk(96, 22, 'lajur', { a: 'end', b: 700, c: CC }) + X.map((x, j) => tk(x, 18, j + 1, { b: 800, c: CC }) + panah(x, 23, x, 37, { c: CC, h: 6 })).join('')
        + Y.map((y, i) => tk(76, y - 3, 'baris ' + (i + 1), { a: 'end', b: 700, c: CC }) + panah(82, y - 8, 102, y - 8, { c: CC, h: 6 })).join('')
        + tk(150, 150, 'Peringkat 2 × 3', { z: 18, b: 800 }));
    },
    matUnsur() {
      const X = [138, 184, 230], Y = [62, 100], N = [[16, 18, 11], [5, 10, 4]];
      return svg(300, 164, 'Unsur baris 2 lajur 3 ialah 4', `<rect x="118" y="78" width="132" height="32" rx="8" fill="currentColor" fill-opacity=".22" stroke="none"/><rect x="213" y="42" width="34" height="70" rx="8" fill="currentColor" fill-opacity=".22" stroke="none"/>` + kurung(104, 264, 38, 116)
        + N.map((b, i) => b.map((v, j) => tk(X[j], Y[i], v, { z: 22, b: 700 })).join('')).join('') + `<circle cx="230" cy="93" r="16" stroke="currentColor" stroke-width="3"/>`
        + tk(230, 18, 'lajur 3', { b: 800, c: CC }) + panah(230, 23, 230, 36, { c: CC, h: 6 }) + tk(70, 98, 'baris 2', { a: 'end', b: 800, c: CC }) + panah(76, 93, 98, 93, { c: CC, h: 6 })
        + `<text x="150" y="150" font-size="18" text-anchor="middle" font-weight="800" fill="${G}" stroke="none">a<tspan dy="5" font-size="13">23</tspan><tspan dy="-5"> = 4</tspan></text>`);
    },
    matDarab() {
      const kt = (x, p, q, n) => `<rect x="${x}" y="54" width="108" height="46" rx="12" fill="currentColor" fill-opacity=".1" stroke="${G}"/>` + tk(x + 24, 84, p, { z: 22, b: 800 }) + tk(x + 54, 83, '×', { z: 18 }) + tk(x + 84, 84, q, { z: 22, b: 800 }) + tk(x + 54, 49, n, { z: 15, b: 700 });
      return svg(300, 160, 'Matriks A m × n darab matriks B n × p: n mesti sama, hasil m × p', kt(24, 'm', 'n', 'A') + kt(168, 'n', 'p', 'B') + `<circle cx="108" cy="77" r="16" stroke="currentColor" stroke-width="3"/><circle cx="192" cy="77" r="16" stroke="currentColor" stroke-width="3"/>`
        + g('M108 95V112Q108 118 114 118H186Q192 118 192 112V95', { c: CC, w: 2.6 }) + tk(150, 138, 'mesti sama', { b: 800, c: CC, z: 15 })
        + g('M48 50V32Q48 26 54 26H246Q252 26 252 32V50', { w: 2.2 }) + tk(150, 18, 'Hasil AB: m × p', { b: 800, z: 16 }));
    },
    matSongsang() {
      const a = { z: 24, b: 800, c: CC }, b = { z: 24, b: 700 };
      return svg(300, 164, 'a dan d bertukar tempat, b dan c bertukar tanda', kurung(8, 118, 14, 98) + tk(38, 46, 'a', a) + tk(88, 46, 'b', b) + tk(38, 86, 'c', b) + tk(88, 86, 'd', a) + panah(50, 50, 74, 68, { c: CC, dua: 1, h: 7 })
        + panah(128, 56, 162, 56, { h: 9, w: 2.6 }) + kurung(172, 292, 14, 98) + tk(204, 46, 'd', a) + tk(258, 46, '−b', b) + tk(204, 86, '−c', b) + tk(258, 86, 'a', a)
        + tk(150, 126, 'Kanan ↘ (a, d): tukar tempat', { b: 800, c: CC, z: 15 }) + tk(150, 150, 'Kiri ↙ (b, c): tukar tanda', { b: 700, z: 15 }));
    },
    // ---------- Bab 3 Insurans ----------
    insAlir() {
      const kt = (x, a, b) => `<rect x="${x}" y="34" width="96" height="62" rx="12" fill="currentColor" fill-opacity=".12" stroke="currentColor"/>` + tk(x + 48, 61, a, { b: 800, z: 15 }) + tk(x + 48, 80, b, { z: 13.5 });
      return svg(300, 132, 'Pemegang polisi membayar premium kepada syarikat insurans dan menerima pampasan apabila berlaku kerugian', kt(3, 'Pemegang', 'polisi') + kt(201, 'Syarikat', 'insurans')
        + panah(104, 48, 195, 48, { c: CC, w: 2.6 }) + tk(150, 38, 'premium', { b: 800, c: CC, z: 15 }) + panah(196, 84, 105, 84, { w: 2.6 }) + tk(150, 104, 'pampasan', { b: 800, z: 15 }) + tk(150, 122, 'jika berlaku kerugian', { z: 13.5 }));
    },
    insKongsi() { // Contoh 7, m/s 89: kos RM20 600, deduktibel 500, 75/25
      const L = 284, x = v => 8 + v / 20600 * L, y0 = 56;
      return svg(300, 156, 'Kos perubatan RM20 600: Puan Chen bayar deduktibel RM500 dan RM5 025, syarikat bayar RM15 075', tk(8, 18, 'Kos perubatan RM20 600', { a: 'start', b: 800, z: 15 })
        + `<rect x="8" y="${y0}" width="${r1(x(500) - 8)}" height="38" fill="currentColor" stroke="none"/><rect x="${r1(x(500))}" y="${y0}" width="${r1(x(5525) - x(500))}" height="38" fill="currentColor" fill-opacity=".42" stroke="none"/><rect x="8" y="${y0}" width="${L}" height="38" rx="3"/>` + ln(x(5525), y0, x(5525), y0 + 38) + ln(x(500), y0, x(500), y0 + 38, { w: 1.4 })
        + tk((x(500) + x(5525)) / 2, y0 + 24, '25%', { b: 800 }) + tk((x(5525) + 292) / 2, y0 + 24, '75%', { b: 800, z: 16 })
        + g(`M12 ${y0 - 3}V${y0 - 10}H20`, { w: 1.6 }) + tk(25, y0 - 7, 'deduktibel RM500', { a: 'start', z: 13.5 })
        + g(`M9 ${y0 + 45}v6H${r1(x(5525) - 2)}v-6`, { c: CC, w: 2.4 }) + tk(8, y0 + 68, 'Kita bayar', { a: 'start', b: 800, c: CC }) + tk(8, y0 + 87, 'RM5 525', { a: 'start', b: 800, c: CC, z: 16 })
        + g(`M${r1(x(5525) + 3)} ${y0 + 45}v6H291v-6`, { w: 2 }) + tk((x(5525) + 292) / 2, y0 + 68, 'Syarikat bayar', { b: 700 }) + tk((x(5525) + 292) / 2, y0 + 87, 'RM15 075', { b: 700, z: 16 }));
    },
    // ---------- Bab 4 Percukaian ----------
    cukaiAlir() {
      const kt = (y, s, penuh) => `<rect x="20" y="${y}" width="260" height="36" rx="11" fill="currentColor" fill-opacity="${penuh ? 1 : .11}" stroke="currentColor"/>` + tk(150, y + 24, s, { b: 800, z: 15.5, c: penuh ? '#fff' : G });
      const pn = (y, s) => panah(46, y, 46, y + 26, { w: 2.6 }) + tk(62, y + 18, s, { a: 'start', z: 14 });
      return svg(300, 238, 'Pendapatan tahunan tolak pengecualian dan pelepasan ialah PB. Kira CP ikut jadual cukai. Tolak rebat dan zakat untuk cukai yang perlu dibayar.', kt(3, 'Pendapatan tahunan') + pn(41, '− pengecualian − pelepasan') + kt(69, 'PB (pendapatan bercukai)') + pn(107, 'kira ikut jadual cukai') + kt(135, 'CP (cukai pendapatan)') + pn(173, '− rebat − zakat') + kt(201, 'Cukai perlu dibayar', 1));
    },
    // ---------- Bab 5 Kekongruenan dan transformasi ----------
    kongruen() {
      const A = [16, 104], B = [116, 104], C = [48, 30], cx = 214, cy = 72, m = [60, 79.3], t = 200 * RAD;
      const pu = P => { const x = P[0] - m[0], y = P[1] - m[1]; return [cx + x * Math.cos(t) - y * Math.sin(t), cy + x * Math.sin(t) + y * Math.cos(t)]; };
      const s = (P, Q, S, f) => poli([P, Q, S], { f: CC, fo: f }) + sengkang(P, Q, 1) + sengkang(Q, S, 2) + sengkang(S, P, 3) + sudut(P, Q, S, 1);
      return svg(300, 154, 'Dua segi tiga kongruen: sisi sepadan sama panjang, sudut sepadan sama besar', s(A, B, C, .1) + s(pu(A), pu(B), pu(C), .3) + tk(150, 146, 'bentuk sama, saiz sama', { b: 700, z: 15 }));
    },
    syaratKongruen() {
      const s = (x, nama, f) => { const A = [x + 4, 66], B = [x + 64, 66], C = [x + 24, 16]; return poli([A, B, C], { f: CC, fo: .08 }) + f(A, B, C) + tk(x + 34, 90, nama, { b: 800, z: 16, c: CC }); };
      return svg(300, 98, 'Empat syarat kongruen: SSS, SAS, ASA, AAS', s(1, 'SSS', (A, B, C) => sengkang(A, B, 1) + sengkang(B, C, 2) + sengkang(C, A, 3)) + s(77, 'SAS', (A, B, C) => sengkang(A, B, 1) + sengkang(C, A, 2) + sudut(A, B, C, 1)) + s(153, 'ASA', (A, B, C) => sudut(A, B, C, 1) + sengkang(A, B, 1) + sudut(B, A, C, 2, 11)) + s(229, 'AAS', (A, B, C) => sudut(A, B, C, 1) + sudut(C, A, B, 2, 9) + sengkang(A, B, 1)));
    },
    isometri() {
      const B = [[0, 0], [26, 0], [0, -34]], o = { f: '#fff' }, im = { f: CC, fo: .4, c: CC }, al = (x, y, f = p => p) => B.map(p => { const q = f(p); return [x + q[0], y + q[1]]; });
      const pt = a => p => [p[0] * Math.cos(a * RAD) - p[1] * Math.sin(a * RAD), p[0] * Math.sin(a * RAD) + p[1] * Math.cos(a * RAD)];
      return svg(300, 118, 'Translasi, pantulan dan putaran mengekalkan bentuk dan saiz', poli(al(6, 82), o) + poli(al(58, 60), im) + panah(34, 64, 54, 55, { c: CC, h: 7 }) + tk(46, 110, 'translasi', { b: 700 })
        + poli(al(112, 78), o) + poli(al(182, 78, p => [-p[0], p[1]]), im) + ln(147, 18, 147, 92, { p: '6 5', c: CC }) + tk(147, 110, 'pantulan', { b: 700 })
        + poli(al(248, 74), o) + poli(al(248, 74, pt(-90)), im) + titik(248, 74, 4, G) + lengkok(248, 74, 40, 62, 118, { c: CC, w: 2.4 }) + `<path d="M225 41l10.5 -4.5l-3 10z" fill="currentColor" stroke="currentColor" stroke-width="1"/>` + tk(248, 110, 'putaran', { b: 700 }));
    },
    faktorSkala() { // Contoh 8(a), m/s 139: 4 unit → 6 unit
      const s = (x, k, o) => poli([[x, 104], [x + 88 * k, 104], [x + 26 * k, 104 - 54 * k]], o);
      return svg(300, 164, 'Objek 4 unit, imej 6 unit, faktor skala 3 per 2', s(10, 1, { f: '#fff' }) + s(152, 1.5, { f: CC, fo: .3, c: CC }) + tk(54, 122, '4 unit', { b: 700 }) + tk(218, 122, '6 unit', { b: 700 }) + tk(48, 92, 'objek') + tk(204, 82, 'imej', { b: 800, c: CC, z: 15 }) + panah(104, 78, 144, 78, { h: 8 }) + tk(100, 150, 'k =', { b: 800, z: 17 }) + pec(130, 145, '6', '4', 22, { b: 800, z: 15 }) + tk(158, 150, '=', { b: 800, z: 17 }) + pec(184, 145, '3', '2', 22, { b: 800, z: 15, c: CC }));
    },
    pusatPembesaran() {
      const P = [22, 112], v = [[58, 2], [104, -10], [72, -50]], O = v.map(p => [P[0] + p[0], P[1] + p[1]]), I = v.map(p => [P[0] + 2 * p[0], P[1] + 2 * p[1]]);
      return svg(300, 150, 'Garis yang menyambung titik imej dengan titik objek bertemu di pusat pembesaran', v.map(p => ln(P[0], P[1], P[0] + 2.22 * p[0], P[1] + 2.22 * p[1], { p: '5 5', w: 1.8 })).join('') + poli(I, { f: CC, fo: .3, c: CC }) + poli(O, { f: '#fff' }) + titik(P[0], P[1], 6)
        + tk(6, 140, 'pusat', { a: 'start', b: 800, c: CC, z: 15 }) + tk(58, 62, 'objek', { b: 700 }) + tk(182, 82, 'imej', { b: 800, z: 16 }) + O.concat(I).map(p => titik(p[0], p[1], 3.4, G)).join(''));
    },
    luasImej() {
      const u = 24, s = (x, n, o) => { let t = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) t += `<rect x="${x + i * u}" y="${88 - (j + 1) * u}" width="${u}" height="${u}" fill="${n > 1 ? CC : '#fff'}" fill-opacity="${n > 1 ? .28 : 1}"${n > 1 ? ' stroke="currentColor"' : ''}/>`; return t; };
      return svg(300, 138, 'Objek 1 petak. k = 2 memberi 4 petak, k = 3 memberi 9 petak', s(22, 1) + s(96, 2) + s(200, 3) + tk(34, 108, 'objek', { b: 700 }) + tk(34, 129, '1 petak', { z: 13.5 }) + tk(120, 108, 'k = 2', { b: 800, c: CC, z: 15 }) + tk(120, 129, '2² = 4 petak', { z: 13.5 }) + tk(236, 108, 'k = 3', { b: 800, c: CC, z: 15 }) + tk(236, 129, '3² = 9 petak', { z: 13.5 }));
    },
    tertibGabungan() {
      const kt = (x, s, f) => `<rect x="${x}" y="40" width="68" height="40" rx="11" fill="currentColor" fill-opacity="${f}" stroke="currentColor"/>` + tk(x + 34, 65, s, { b: 800 });
      return svg(300, 112, 'Gabungan AB: lakukan B pada objek dahulu, kemudian A pada imej itu', kt(3, 'Objek', 0) + kt(116, 'Imej 1', .16) + kt(229, 'Imej 2', .36) + panah(75, 60, 111, 60, { c: CC, w: 2.8 }) + panah(188, 60, 224, 60, { c: CC, w: 2.8 }) + tk(93, 30, 'B', { z: 22, b: 800, c: CC }) + tk(206, 30, 'A', { z: 22, b: 800, c: CC }) + tk(93, 102, 'dahulu') + tk(206, 102, 'kemudian'));
    },
    luasLorek() { // Contoh 13, m/s 147: k = 9/5, imej 243, objek 75
      const t = k => [[10, 126], [10 + 88 * k, 126], [10 + 62 * k, 126 - 60 * k], [10 + 14 * k, 126 - 60 * k]], p = P => 'M' + P.map(a => a.map(r1).join(' ')).join('L') + 'Z';
      return svg(300, 156, 'Trapezium ABCD di dalam imejnya AEFG. Luas berwarna 243 tolak 75 sama dengan 168', `<path d="${p(t(1.8))}${p(t(1))}" fill="currentColor" fill-opacity=".38" fill-rule="evenodd" stroke="none"/>` + poli(t(1.8), { c: CC }) + poli(t(1), {}) + tk(50, 102, 'objek', { b: 700 }) + tk(82, 48, 'berwarna', { b: 800 }) + tk(54, 144, '20 cm', { z: 13 }) + tk(132, 144, '16 cm', { z: 13 })
        + tk(184, 32, 'k = 36/20 = 9/5', { a: 'start', b: 800, z: 13.5, c: CC }).replace('k = 36/20 = 9/5', 'AE : AB = 9 : 5') + tk(184, 58, 'imej = 243 cm²', { a: 'start' }) + tk(184, 80, 'objek = 75 cm²', { a: 'start' }) + tk(184, 104, '243 − 75', { a: 'start', b: 700 }) + tk(184, 124, '= 168 cm²', { a: 'start', b: 800, c: CC }));
    },
    teselasi() {
      const P = (cx, cy, r, n, a0) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((a0 + i * 360 / n) * RAD), cy - r * Math.sin((a0 + i * 360 / n) * RAD)]);
      const wr = [.42, .14];
      let a = ''; const H = P(50, 52, 42, 6, 0); for (let i = 0; i < 6; i++) a += poli([[50, 52], H[i], H[(i + 1) % 6]], { f: CC, fo: wr[i % 2] });
      let b = ''; [[-1, -1], [0, -1], [-1, 0], [0, 0]].forEach(([i, j], k) => { b += `<rect x="${150 + i * 36}" y="${52 + j * 36}" width="36" height="36" fill="currentColor" fill-opacity="${wr[(k === 0 || k === 3) ? 0 : 1]}"/>`; });
      let c = ''; const s = 23; [90, 210, 330].forEach((t, k) => { c += poli(P(250 + s * Math.cos(t * RAD), 52 - s * Math.sin(t * RAD), s, 6, 30), { f: CC, fo: [.42, .14, .27][k] }); });
      return svg(300, 146, 'Enam segi tiga sama sisi, empat segi empat sama atau tiga heksagon bertemu di satu bucu, jumlah sudut 360°', a + b + c + [50, 150, 250].map(x => titik(x, 52, 5, G)).join('') + tk(50, 122, '6 × 60°', { b: 800, z: 15 }) + tk(150, 122, '4 × 90°', { b: 800, z: 15 }) + tk(250, 122, '3 × 120°', { b: 800, z: 15 }) + tk(150, 143, 'Setiap satu = 360° di satu bucu', { z: 13.5 }));
    },
    // ---------- Bab 6 Trigonometri ----------
    segiTigaTegak() {
      const A = [22, 124], B = [184, 124], C = [184, 24], t = Math.atan2(100, 162) / RAD;
      return svg(300, 154, 'Segi tiga bersudut tegak: sisi bertentangan dengan θ, sisi bersebelahan dengan θ dan hipotenus', poli([A, B, C], { f: CC, fo: .1 }) + g('M170 124V110H184', { w: 1.8 }) + lengkok(A[0], A[1], 36, 0, t, { c: CC, w: 2.6 }) + tk(68, 117, 'θ', { z: 18, b: 800, c: CC })
        + ln(...B, ...C, { c: CC, w: 4 }) + tk(192, 71, 'bertentangan', { a: 'start', b: 800, c: CC }) + tk(192, 88, 'dengan θ', { a: 'start', z: 13.5 }) + tk(104, 144, 'bersebelahan', { b: 700 }) + tk(94, 62, 'hipotenus', { b: 700, t: `rotate(${r1(-t)} 94 62)` }));
    },
    bulatanUnit() {
      const cx = 92, cy = 94, r = 70, t = 48, x = cx + r * Math.cos(t * RAD), y = cy - r * Math.sin(t * RAD);
      return svg(300, 186, 'Bulatan unit berjejari 1: koordinat-x ialah kos θ, koordinat-y ialah sin θ', panah(8, cy, 188, cy, { w: 1.6, h: 7 }) + panah(cx, 180, cx, 8, { w: 1.6, h: 7 }) + `<circle cx="${cx}" cy="${cy}" r="${r}"/>` + lengkok(cx, cy, 20, 0, t, { c: CC, w: 2.4 }) + tk(cx + 31, cy - 9, 'θ', { z: 15, b: 800, c: CC })
        + ln(cx, cy, x, y, { w: 2.6 }) + tk(cx + 13, cy - 34, '1', { z: 15, b: 800 }) + ln(cx, cy, x, cy, { c: CC, w: 5 }) + ln(x, cy, x, y, { c: CC, w: 5 }) + titik(x, y, 6, G) + tk(x + 9, y - 6, 'P (x, y)', { a: 'start', b: 800, z: 15 })
        + tk((cx + x) / 2, cy + 18, 'x', { b: 800, c: CC, z: 16 }) + tk(x + 11, (cy + y) / 2 + 6, 'y', { b: 800, c: CC, z: 16 }) + tk(200, 96, 'kos θ = x', { a: 'start', b: 800, z: 17, c: CC }) + tk(200, 122, 'sin θ = y', { a: 'start', b: 800, z: 17, c: CC }));
    },
    sukuanTanda() {
      const k = (x, y, n, s, f) => `<rect x="${x}" y="${y}" width="104" height="58" fill="currentColor" fill-opacity="${f}" stroke="none"/>` + tk(x + 52, y + 22, n, { z: 13.5 }) + tk(x + 52, y + 44, s, { z: 17, b: 800, c: CC });
      return svg(300, 186, 'Sukuan I semua positif, sukuan II sin positif, sukuan III tan positif, sukuan IV kos positif', k(42, 34, 'Sukuan II', 'sin +', .1) + k(150, 34, 'Sukuan I', 'semua +', .24) + k(42, 96, 'Sukuan III', 'tan +', .24) + k(150, 96, 'Sukuan IV', 'kos +', .1) + panah(38, 94, 262, 94, { h: 7 }) + panah(148, 160, 148, 23, { h: 7 }) + tk(151, 16, '90°', { b: 700 }) + tk(34, 99, '180°', { a: 'end', b: 700 }) + tk(151, 178, '270°', { b: 700 }) + tk(267, 91, '0°', { a: 'start', b: 700 }) + tk(265, 110, '360°', { a: 'start', b: 700 }));
    },
    sudutRujukan() { // Contoh 1(b), m/s 176: θ = 239°, α = 59°
      const cx = 122, cy = 74, L = 84, x = cx + L * Math.cos(239 * RAD), y = cy - L * Math.sin(239 * RAD);
      return svg(300, 172, 'θ = 239° di sukuan III, sudut rujukan sepadan α = 239° − 180° = 59°', panah(16, cy, 246, cy, { h: 7, w: 1.8 }) + panah(cx, 162, cx, 6, { h: 7, w: 1.8 }) + g(`M${cx} ${cy}` + Array.from({ length: 13 }, (_, i) => { const a = (180 + i * 59 / 12) * RAD; return `L${r1(cx + 38 * Math.cos(a))} ${r1(cy - 38 * Math.sin(a))}`; }).join('') + 'Z', { f: CC, fo: .3, s: 1 })
        + lengkok(cx, cy, 26, 0, 239, { w: 2.2 }) + ln(cx, cy, x, y, { c: CC, w: 3.6 }) + titik(x, y, 5) + tk(cx + 26, cy - 24, 'θ = 239°', { a: 'start', b: 700, z: 15 }) + tk(80, 104, 'α', { z: 18, b: 800, c: CC, a: 'end' }) + tk(28, cy - 8, '180°', { z: 13.5 }) + tk(250, cy + 5, '0°', { a: 'start', z: 13.5 }) + tk(cx + 14, 112, 'α = 239° − 180°', { a: 'start', b: 800, c: CC, z: 15 }) + tk(cx + 32, 133, '= 59°', { a: 'start', b: 800, c: CC, z: 15 }));
    },
    grafSinKos() {
      const X = d => 34 + d * .672, Y = v => 80 - v * 54;
      return svg(300, 172, 'Graf y = sin x dan y = kos x dari 0° hingga 360°', [90, 180, 270, 360].map(d => ln(X(d), Y(1), X(d), 146, { p: '2 5', w: 1.3 }) + tk(X(d), 163, d + '°', { b: 700 })).join('') + tk(34, 163, '0°', { b: 700 }) + panah(34, 80, 296, 80, { h: 7, w: 1.8 }) + panah(34, 148, 34, 6, { h: 7, w: 1.8 }) + [1, -1].map(v => ln(34, Y(v), X(360), Y(v), { p: '2 5', w: 1.3 }) + tk(26, Y(v) + 5, v > 0 ? 1 : '−1', { a: 'end', b: 700 })).join('')
        + keluk(d => Math.cos(d * RAD), 0, 360, X, Y, { w: 2.8, p: '8 5' }) + keluk(d => Math.sin(d * RAD), 0, 360, X, Y, { c: CC, w: 3.6 }) + tk(X(90), 19, 'sin x', { b: 800, c: CC, z: 16 }) + tk(X(346), 19, 'kos x', { b: 800, z: 16 }));
    },
    grafTan() {
      const X = d => 34 + d * .672, Y = v => 80 - v * 15, H = 4.4, t = d => Math.tan(d * RAD), had = Math.atan(H) / RAD;
      return svg(300, 172, 'Graf y = tan x: tidak tertakrif pada 90° dan 270°, berulang setiap 180°', panah(34, 80, 296, 80, { h: 7, w: 1.8 }) + panah(34, 148, 34, 6, { h: 7, w: 1.8 }) + [90, 270].map(d => ln(X(d), 12, X(d), 146, { p: '6 5', w: 2 })).join('') + [180, 360].map(d => ln(X(d), 80, X(d), 146, { p: '2 5', w: 1.3 })).join('') + [0, 90, 180, 270, 360].map(d => tk(X(d), 163, d + '°', { b: d % 180 ? 800 : 600 })).join('')
        + keluk(t, 0, had, X, Y, { c: CC, w: 3.6 }) + keluk(t, 180 - had, 180 + had, X, Y, { c: CC, w: 3.6 }) + keluk(t, 360 - had, 360, X, Y, { c: CC, w: 3.6 }) + tk(X(90) + 8, 24, 'tidak tertakrif', { a: 'start', z: 13 }));
    },
    grafAbc() { // y = 3 sin 2x + 1
      const X = d => 40 + d * .655, Y = v => 116 - v * 19;
      return svg(300, 220, 'Graf y = 3 sin 2x + 1: amplitud 3, tempoh 180°, garis tengah y = 1', tk(168, 17, 'y = 3 sin 2x + 1', { b: 800, z: 16, c: CC }) + [90, 180, 270, 360].map(d => ln(X(d), Y(0), X(d), 162, { p: '2 5', w: 1.3 })).join('') + panah(40, Y(0), 296, Y(0), { h: 7, w: 1.8 }) + panah(40, 164, 40, 22, { h: 7, w: 1.8 }) + ln(40, Y(4), X(360), Y(4), { p: '2 5', w: 1.3 }) + ln(40, Y(1), X(360), Y(1), { p: '7 5', w: 1.8 }) + [4, 1, -2].map(v => tk(32, Y(v) + 5, String(v).replace('-', '−'), { a: 'end', b: 700 }) + ln(37, Y(v), 43, Y(v), { w: 1.8 })).join('')
        + keluk(d => 3 * Math.sin(2 * d * RAD) + 1, 0, 360, X, Y, { c: CC, w: 3.6 }) + panah(X(112), Y(1), X(112), Y(4), { dua: 1, h: 7 }) + tk(X(118), Y(2.7), 'a = 3', { a: 'start', b: 800 }) + tk(X(315), Y(1) - 7, 'c = 1', { b: 800 })
        + [0, 90, 180, 270, 360].map(d => tk(X(d), 178, d + '°', { b: d % 180 ? 600 : 800 })).join('') + panah(40, 192, X(180), 192, { dua: 1, h: 7 }) + tk((40 + X(180)) / 2, 210, 'tempoh 180°', { b: 800 }) + tk(X(204), 210, '=', { a: 'start' }) + pec(X(252), 205, '360°', '2', 36, {}));
    },
    // ---------- Bab 7 Data terkumpul ----------
    selangKelas() { // Contoh 1, m/s 199: 145–149
      const X = v => 40 + (v - 144.5) * 44;
      return svg(300, 172, 'Kelas 145–149: had bawah 145, had atas 149, sempadan 144.5 dan 149.5, titik tengah 147, saiz 5', `<rect x="40" y="52" width="220" height="40" fill="currentColor" fill-opacity=".2" stroke="currentColor"/>` + tk(150, 77, 'kelas 145–149', { b: 800, z: 16 })
        + [145, 149].map(v => ln(X(v), 44, X(v), 58, { w: 2.2 })).join('') + tk(X(145) - 6, 18, 'had bawah') + tk(X(145), 38, '145', { b: 800, z: 16 }) + tk(X(149) + 6, 18, 'had atas') + tk(X(149), 38, '149', { b: 800, z: 16 }) + tk(150, 18, 'titik tengah') + tk(150, 38, '147', { b: 800, z: 16 }) + ln(150, 44, 150, 58, { w: 2 })
        + ln(40, 92, 40, 104, { c: CC }) + ln(260, 92, 260, 104, { c: CC }) + tk(20, 119, '144.5', { b: 800, z: 16, c: CC, a: 'start' }) + tk(280, 119, '149.5', { b: 800, z: 16, c: CC, a: 'end' }) + tk(4, 137, 'sempadan bawah', { c: CC, a: 'start' }) + tk(296, 137, 'sempadan atas', { c: CC, a: 'end' }) + panah(70, 113, 230, 113, { dua: 1, h: 7, w: 1.8 }) + tk(150, 164, 'saiz = 149.5 − 144.5 = 5', { b: 800, z: 15 }));
    },
    histogram() { // Contoh 3, m/s 201
      const X = v => 40 + (v - 62.5) * 3.35, Y = f => 134 - f * 3.5, D = [5, 10, 20, 30, 25, 10], T = [[64.5, 0], ...D.map((f, i) => [74.5 + i * 10, f]), [134.5, 0]];
      return svg(300, 178, 'Histogram laju kereta dengan kekerapan 5, 10, 20, 30, 25, 10 dan poligon kekerapan pada titik tengah', panah(38, 134, 296, 134, { h: 7 }) + panah(38, 134, 38, 12, { h: 7 }) + D.map((f, i) => `<rect x="${r1(X(69.5 + i * 10))}" y="${r1(Y(f))}" width="33.5" height="${r1(f * 3.5)}" fill="currentColor" fill-opacity=".25" stroke="currentColor"/>`).join('')
        + garis(T.map(([x, f]) => [X(x), Y(f)]), { w: 2.8 }) + T.map(([x, f]) => titik(X(x), Y(f), 4.4, G)).join('') + [69.5, 89.5, 109.5, 129.5].map(v => tk(X(v), 151, v, { z: 13 })).join('') + [10, 20, 30].map(f => tk(30, Y(f) + 5, f, { a: 'end', z: 13 }) + ln(35, Y(f), 41, Y(f), { w: 1.8 })).join('') + tk(46, 16, 'bilangan kereta', { a: 'start', z: 13.5 }) + tk(167, 172, 'laju (km/j), sempadan kelas', { z: 13.5 }) + tk(X(116.5), Y(29), 'poligon', { a: 'start', b: 800 }));
    },
    ogif() { // Contoh 7, m/s 207
      const X = v => 50 + (v - 99.5) * .76, Y = f => 142 - f * 1.95, P = [[99.5, 0], [149.5, 4], [199.5, 15], [249.5, 30], [299.5, 51], [349.5, 59], [399.5, 60]];
      return svg(300, 184, 'Ogif: kekerapan longgokan 0, 4, 15, 30, 51, 59 dan 60 diplot melawan sempadan atas', panah(38, 142, 296, 142, { h: 7 }) + panah(38, 142, 38, 10, { h: 7 }) + [[199.5, 15], [249.5, 30], [299.5, 51]].map(([x, f]) => ln(X(x), 142, X(x), Y(f), { p: '3 5', w: 1.5 }) + ln(38, Y(f), X(x), Y(f), { p: '3 5', w: 1.5 })).join('')
        + g(P.slice(1).reduce((d, [x, f], i) => { const [a, b] = P[i], m = j => j <= 0 || j >= P.length - 1 ? 0 : (P[j + 1][1] - P[j - 1][1]) / 100, h = (x - a) / 3; return d + `C${r1(X(a + h))} ${r1(Y(b + m(i) * h))} ${r1(X(x - h))} ${r1(Y(f - m(i + 1) * h))} ${r1(X(x))} ${r1(Y(f))}`; }, `M${X(99.5)} ${Y(0)}`), { c: CC, w: 3.6 }) + P.map(([x, f]) => titik(X(x), Y(f), 4.6, G)).join('') + [99.5, 199.5, 299.5, 399.5].map(x => tk(X(x), 159, x, { z: 13 })).join('')
        + [15, 30, 51].map(f => tk(30, Y(f) + 5, f, { a: 'end', z: 13 })).join('') + tk(46, 18, 'kekerapan longgokan', { a: 'start', z: 13.5 }) + tk(167, 180, 'kuantiti garam (mg), sempadan atas', { z: 13.5 }));
    },
    bacaOgif() {
      const f = x => 1 / (1 + Math.exp(-(x - 170) / 48)), lo = f(52), hi = f(288), y = x => (f(x) - lo) / (hi - lo) * 40, Y = v => 150 - v * 3.1, cari = v => { let a = 52, b = 288; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; y(m) < v ? a = m : b = m; } return a; };
      const q = n => `Q<tspan dy="4" font-size="11.5">${n}</tspan>`, D = [[10, '¼N', q(1)], [20, '½N', 'median'], [30, '¾N', q(3)]];
      return svg(300, 180, 'Baca ogif: dari ¼N, ½N dan ¾N ke lengkung, kemudian turun ke paksi mengufuk untuk Q₁, median dan Q₃', panah(46, 150, 296, 150, { h: 7 }) + panah(46, 150, 46, 10, { h: 7 }) + keluk(y, 52, 288, x => x, Y, { c: CC, w: 3.6 })
        + D.map(([v, a, b]) => { const x = cari(v); return panah(46, Y(v), x, Y(v), { p: '5 4', w: 1.8, h: 7 }) + panah(x, Y(v), x, 148, { p: '5 4', w: 1.8, h: 7 }) + tk(39, Y(v) + 5, a, { a: 'end', b: 800, z: 15 }) + tk(x, 169, b, { b: 800, c: CC, z: 15 }); }).join('') + ln(43, Y(40), 49, Y(40), { w: 1.8 }) + tk(39, Y(40) + 5, 'N', { a: 'end', b: 800, z: 15 }));
    },
    sisihan() {
      const b = (y, P, s) => P.map(([x, n]) => Array.from({ length: n }, (_, i) => titik(150 + x * 15, y - 7 - i * 13, 5.6)).join('')).join('') + ln(14, y, 286, y, { w: 1.8 });
      return svg(300, 170, 'Data yang rapat dengan min mempunyai sisihan piawai kecil, data yang jauh dari min mempunyai sisihan piawai besar', ln(150, 6, 150, 146, { p: '5 5', w: 1.8 }) + b(58, [[-2, 1], [-1, 2], [0, 3], [1, 2], [2, 1]]) + b(136, [[-8, 1], [-6, 1], [-4, 1], [-2, 1], [0, 1], [2, 1], [4, 1], [6, 1], [8, 1]])
        + tk(196, 30, 'σ kecil: rapat', { a: 'start', b: 800, z: 14 }) + tk(196, 106, 'σ besar: jauh', { a: 'start', b: 800, z: 14 }) + tk(150, 163, 'min', { b: 700, z: 15 }));
    },
    // ---------- Bab 8 Pemodelan ----------
    tigaFungsi() {
      const s = (x0, f, nama, extra = '') => paksi(x0, 94, x0 + 82, 12) + keluk(f, 0, 1, x => x0 + x * 70, y => 94 - y * 72, { c: CC, w: 3.6 }) + tk(x0 + 38, 116, nama, { b: 800, z: 15 }) + extra;
      return svg(300, 126, 'Linear garis lurus, kuadratik parabola, eksponen naik dengan mendadak', s(12, x => .14 + .78 * x, 'linear') + s(112, x => .94 - 3.6 * (x - .5) ** 2, 'kuadratik') + s(212, x => .1 * Math.pow(9.4, x), 'eksponen', tk(205, 91, 'C', { z: 13 })));
    }
  };
  window.NOTA_RAJAH = Object.assign(window.NOTA_RAJAH || {}, R);
  window.NOTA_RJ = { G, r1, svg, tk, g, ln, poli, garis, titik, panah, lengkok, paksi, sengkang, sudut, kurung, keluk, pec };
})();
