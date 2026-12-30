// Rajah nota tambahan (Tingkatan 4 Bab 3 hingga 10, Tingkatan 5 Bab 1 hingga 8). Perlu rajah-t5.js dimuatkan dahulu.
// Dipanggil oleh nota.js melalui medan "f" dalam nota-t4.json dan nota-t5.json. Lebar kanvas 300, tulisan paling kecil 12.
(function () {
  const { G, r1, svg, tk, g, ln, poli, garis, titik, panah, lengkok, paksi, kurung, keluk, pec } = window.NOTA_RJ;
  const M = '#8c1d2c', H = '#0f6e6a', O = '#a35a00', B = '#2f56a6', K = '#857468';
  let bil = 0;
  // Kotak berisi beberapa baris teks di tengah
  const kt = (x, y, w, h, baris, c = G, o = {}) => { const a = [].concat(baris), z = o.z || 14, j = o.j || z + 4, y0 = y + h / 2 + z * .36 - (a.length - 1) * j / 2; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 9}" fill="${c}" fill-opacity="${o.f ?? .1}" stroke="${c}" stroke-width="${o.w || 1.8}"/>` + a.map((t, i) => tk(x + w / 2, y0 + i * j, t, { z: i && o.z2 ? o.z2 : z, b: i && o.b2 ? o.b2 : 800, c: i && o.c2 ? o.c2 : o.c || c })).join(''); };
  const bul = (x, y, r, c = M, o = {}) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${o.k ? '#fffdf8' : c}" fill-opacity="${o.f ?? 1}" stroke="${o.s === 0 ? 'none' : c}" stroke-width="${o.w || 2}"/>`;
  // Kiri: teks bermula di kiri
  const kr = (x, y, s, o = {}) => tk(x, y, s, { a: 'start', ...o });
  // Jadual: L lebar lajur, D baris (sel teks atau [teks, warna]), baris pertama kepala
  const jadual = (x, y, L, t, D, o = {}) => {
    const w = L.reduce((a, b) => a + b, 0), h = t * D.length; let s = `<rect x="${x}" y="${y}" width="${w}" height="${t}" rx="0" fill="${o.c || M}" fill-opacity=".14" stroke="none"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" stroke-width="1.6"/>`, X = x;
    L.forEach((l, j) => { if (j) s += ln(X, y, X, y + h, { w: 1.2 }); D.forEach((r, i) => { const [v, c] = [].concat(r[j]); s += tk(o.kiri && !j ? X + 7 : X + l / 2, y + i * t + t / 2 + 5, v, { z: o.z || 14, b: i && !c ? 600 : 800, c: c || G, a: o.kiri && !j ? 'start' : 'middle' }); }); X += l; });
    for (let i = 1; i < D.length; i++) s += ln(x, y + i * t, x + w, y + i * t, { w: 1.2 }); return s;
  };
  // Garis nombor: X memetakan nilai kepada kedudukan
  const gnombor = (x0, x1, y, T, X, o = {}) => ln(x0, y, x1, y, { w: 1.8 }) + T.map(t => ln(X(t), y - 4, X(t), y + 4, { w: 1.6 }) + (o.t === 0 ? '' : tk(X(t), y + 19, String(t).replace('-', '−'), { z: 13 }))).join('');
  // Gambar rajah Venn dua set. w: warna lorek bagi rantau a (A sahaja), i (tengah), b (B sahaja), l (luar)
  const venn = (x, y, w, h, o = {}) => {
    const r = o.r || h * .32, cx = x + w / 2, cy = y + h / 2 + (o.dy || 0), d = r * .62, A = `cx="${r1(cx - d)}" cy="${r1(cy)}" r="${r1(r)}"`, Bb = `cx="${r1(cx + d)}" cy="${r1(cy)}" r="${r1(r)}"`, id = 'rn' + (++bil), c = o.c || M, F = '#f7f0f0';
    let s = ''; const L = o.l || '';
    const isi = (b, f) => `<circle ${b} fill="${f}" stroke="none"/>`;
    if (L.includes('l')) s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" fill-opacity=".32" stroke="none"/>` + isi(A, F) + isi(Bb, F);
    const lor = (b, clip) => `<circle ${b} fill="${c}" fill-opacity=".32" stroke="none" ${clip ? `clip-path="url(#${id})"` : ''}/>`;
    s += `<clipPath id="${id}"><circle ${A}/></clipPath><mask id="${id}a"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="none"/><circle ${Bb} fill="#000" stroke="none"/></mask><mask id="${id}b"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="none"/><circle ${A} fill="#000" stroke="none"/></mask>`;
    if (L.includes('i')) s += lor(Bb, 1);
    if (L.includes('a')) s += `<g mask="url(#${id}a)">${lor(A)}</g>`;
    if (L.includes('b')) s += `<g mask="url(#${id}b)">${lor(Bb)}</g>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><circle ${A}/><circle ${Bb}/>`;
    if (o.n !== 0) s += tk(cx - d - r * .78, cy - r * .86, o.A || 'A', { z: o.nz || 15, b: 800 }) + tk(cx + d + r * .78, cy - r * .86, o.B || 'B', { z: o.nz || 15, b: 800 });
    if (o.x !== 0) s += tk(x + 11, y + 17, 'ξ', { z: 15 });
    return { s, a: [cx - d - r * .42, cy], i: [cx, cy], b: [cx + d + r * .42, cy], cx, cy, r, d };
  };
  const petak = (X, Y, x1, y1) => { let d = ''; for (let i = 0; i <= x1; i++) d += `M${r1(X(i))} ${r1(Y(0))}V${r1(Y(y1))}`; for (let i = 0; i <= y1; i++) d += `M${r1(X(0))} ${r1(Y(i))}H${r1(X(x1))}`; return g(d, { c: '#d9cbc0', w: 1 }); };
  // Matriks: D baris (sel teks atau [teks, warna]); l lebar lajur, t tinggi baris
  const mat = (x, y, D, o = {}) => { const l = o.l || 34, h = o.t || 30, w = D[0].length * l; return kurung(x, x + w + 14, y, y + D.length * h) + D.map((r, i) => r.map((v, j) => { const [s, c] = [].concat(v); return tk(x + 7 + l * (j + .5), y + h * (i + .5) + (o.z || 18) * .36, s, { z: o.z || 18, b: 800, c: c || o.c || G }); }).join('')).join(''); };

  const R = {
    // ---------- T4 Bab 3 Penaakulan logik ----------
    ayatPernyataan() {
      return svg(300, 146, '28 + 12 = 40 benar dan negatif 6 kurang daripada negatif 8 palsu, kedua-duanya pernyataan. x + 3 = 5 tidak boleh ditentukan, jadi bukan pernyataan',
        jadual(4, 6, [104, 86, 102], 33, [['Ayat', 'Nilai', 'Pernyataan?'], ['28 + 12 = 40', ['Benar', H], ['✓ Ya', H]], ['−6 &lt; −8', ['Palsu', M], ['✓ Ya', H]], ['x + 3 = 5', ['Tiada', K], ['✗ Bukan', M]]]));
    },
    semuaSebilangan() {
      const b = (y, n, k, t) => kr(4, y + 5, n, { z: 15, b: 800 }) + [0, 1, 2, 3, 4].map(i => bul(122 + i * 30, y, 11, H, { k: i >= k })).join('') + tk(182, y + 32, t, { z: 13 });
      return svg(300, 132, 'Semua: lima daripada lima bulatan berwarna. Sebilangan: tiga daripada lima bulatan berwarna', b(22, 'Semua', 5, 'setiap bulatan berwarna') + b(90, 'Sebilangan', 3, 'sebahagian sahaja berwarna'));
    },
    penafianGaris() {
      const X = x => 96 + x * 27, b = (y, t, c, isi, k) => kr(4, y - 14, t, { z: 14, b: 800, c }) + gnombor(84, 296, y, [0, 1, 2, 3, 4, 5, 6], X) + panah(X(3), y, k > 0 ? 296 : 82, y, { c, w: 4, h: 10 }) + bul(X(3), y, 6, c, { k: !isi, w: 2.6 });
      return svg(300, 138, 'x lebih daripada 3 ialah semua nombor di kanan 3. Penafiannya x kurang daripada atau sama dengan 3, iaitu 3 dan semua nombor di kirinya', b(36, 'Asal: x &gt; 3', H, 0, 1) + b(106, 'Penafian: x ≤ 3', M, 1, -1));
    },
    jadualBenar() {
      const b = ['Benar', H], p = ['Palsu', M];
      return svg(300, 156, 'Jadual kebenaran: p dan q benar hanya jika kedua-dua benar. p atau q palsu hanya jika kedua-dua palsu', jadual(4, 5, [58, 58, 86, 90], 29, [['p', 'q', 'p dan q', 'p atau q'], [b, b, b, b], [b, p, p, b], [p, b, p, b], [p, p, p, p]]));
    },
    implikasiPetak() {
      const k = (x, y, n, a, c, b) => kt(x, y, 136, 66, [n, a, b], c, { z: 15, z2: 13, b2: 600, c2: G, j: 18 });
      return svg(300, 186, 'Asal: Jika p, maka q. Akas: Jika q, maka p. Songsangan: Jika bukan p, maka bukan q. Kontrapositif: Jika bukan q, maka bukan p. Asal dan kontrapositif sama nilai', ln(128, 66, 172, 118, { c: H, w: 2.4, p: '5 5' }) + k(4, 4, 'Asal', 'Jika p,', H, 'maka q') + k(160, 4, 'Akas', 'Jika q,', O, 'maka p') + k(4, 114, 'Songsangan', 'Jika bukan p,', O, 'maka bukan q') + k(160, 114, 'Kontrapositif', 'Jika bukan q,', H, 'maka bukan p')
        + `<rect x="106" y="80" width="88" height="24" rx="12" fill="#fffdf8" stroke="${H}" stroke-width="1.6"/>` + tk(150, 97, 'sama nilai', { z: 13, b: 800, c: H }));
    },
    duaHala() {
      return svg(300, 112, 'p jika dan hanya jika q bermaksud Jika p, maka q dan Jika q, maka p', kt(6, 32, 52, 48, 'p', H, { z: 22 }) + kt(242, 32, 52, 48, 'q', H, { z: 22 }) + panah(66, 46, 234, 46, { c: M, w: 2.4 }) + panah(234, 68, 66, 68, { c: O, w: 2.4 }) + tk(150, 34, 'Jika p, maka q', { z: 14, b: 800, c: M }) + tk(150, 90, 'Jika q, maka p', { z: 14, b: 800, c: O }));
    },
    penyangkal() { // Contoh 14(a), m/s 69
      const P = (cx, cy, r, n, c, k) => { let d = ''; for (let i = 0; i < n; i++) { const z = -Math.PI / 2 + i * 2 * Math.PI / n; d += (i ? 'L' : 'M') + (cx + r * Math.cos(z)).toFixed(1) + ' ' + (cy + r * Math.sin(z)).toFixed(1); } return `<path d="${d}Z" stroke="${c}" stroke-width="2.4" fill="${c}" fill-opacity="${k}"/>`; };
      return svg(300, 136, 'Segi tiga mempunyai hasil tambah sudut pedalaman 180°, tetapi pentagon 540°. Pentagon ialah contoh penyangkal', P(76, 48, 36, 3, H, .14) + P(224, 44, 38, 5, M, .16) + tk(76, 58, '180°', { z: 15, b: 800, c: H }) + tk(224, 50, '540°', { z: 17, b: 800, c: M }) + tk(76, 100, 'segi tiga ✓', { z: 14, b: 700, c: H }) + tk(224, 100, 'pentagon ✗', { z: 14, b: 800, c: M }) + tk(150, 128, 'Pentagon menyangkal ayat itu', { z: 14, b: 700 }));
    },
    hujahKotak() {
      return svg(300, 146, 'Dua premis membawa kepada satu kesimpulan', kt(4, 6, 140, 46, ['Premis 1', 'maklumat diberi'], B, { z2: 13, b2: 600, c2: G }) + kt(156, 6, 140, 46, ['Premis 2', 'maklumat diberi'], B, { z2: 13, b2: 600, c2: G }) + panah(74, 56, 124, 88, { w: 2.4 }) + panah(226, 56, 176, 88, { w: 2.4 }) + kt(70, 92, 160, 48, ['∴ Kesimpulan', 'yang kita dapat'], H, { z: 16, z2: 13, b2: 600, c2: G }));
    },
    deduktifVenn() {
      return svg(300, 156, 'Set mamalia berada di dalam set haiwan yang menyusui anaknya. Kucing berada dalam set mamalia, jadi kucing menyusui anaknya', `<ellipse cx="150" cy="78" rx="142" ry="72" fill="${O}" fill-opacity=".1" stroke="${O}"/><ellipse cx="150" cy="94" rx="92" ry="44" fill="${H}" fill-opacity=".16" stroke="${H}"/>` + tk(150, 34, 'menyusui anaknya', { z: 16, b: 800, c: O }) + tk(150, 78, 'mamalia', { z: 16, b: 800, c: H }) + titik(118, 107, 6, M) + kr(130, 113, 'kucing', { z: 16, b: 800, c: M }));
    },
    bentukHujah() {
      const kad = (x, n, isi) => tk(x + 47, 18, n, { z: 14, b: 800 }) + `<rect x="${x}" y="26" width="94" height="92" rx="8" stroke-width="1.4" stroke="#c9b8aa"/>` + isi, baris = (x, y, a, t, c) => tk(x + 26, y, a, { z: 18, b: 800, c }) + tk(x + 60, y, t, { z: 15, b: 800, c });
      return svg(300, 124, 'Bentuk I: C dalam A, A dalam B. Bentuk II: p benar, maka q benar. Bentuk III: bukan q, maka bukan p',
        kad(2, 'Bentuk I', `<circle cx="49" cy="72" r="39" fill="${O}" fill-opacity=".1" stroke="${O}"/><circle cx="49" cy="82" r="24" fill="${H}" fill-opacity=".16" stroke="${H}"/>` + tk(49, 51, 'B', { b: 800, c: O }) + tk(49, 75, 'A', { b: 800, c: H }) + titik(41, 91, 4, M) + kr(47, 96, 'C', { b: 800, c: M, z: 13 }))
        + kad(103, 'Bentuk II', tk(130, 56, 'p', { z: 20, b: 800 }) + tk(164, 56, '✓', { z: 18, b: 800, c: H }) + panah(149, 64, 149, 84, { h: 7 }) + tk(130, 106, 'q', { z: 20, b: 800 }) + tk(164, 106, '✓', { z: 18, b: 800, c: H }))
        + kad(204, 'Bentuk III', tk(231, 56, 'q', { z: 20, b: 800 }) + tk(265, 56, '✗', { z: 18, b: 800, c: M }) + panah(250, 64, 250, 84, { h: 7 }) + tk(231, 106, 'p', { z: 20, b: 800 }) + tk(265, 106, '✗', { z: 18, b: 800, c: M })));
    },
    induktifTitik() {
      const k = (cx, n) => { let s = ''; for (let i = 0; i < n; i++) s += bul(cx - (n * 17) / 2 + i * 17, 24, 6, H) + bul(cx - (n * 17) / 2 + i * 17, 42, 6, H); return s + bul(cx + (n * 17) / 2, 42, 6, M) + tk(cx, 72, 2 * n + 1, { z: 19, b: 800 }) + tk(cx, 92, `2(${n}) + <tspan fill="${M}">1</tspan>`, { z: 14, b: 700, c: H }); };
      return svg(300, 130, 'Corak titik 1, 3, 5: setiap satu ialah 2 kali n tambah 1 dengan n bermula daripada 0, jadi kesimpulan umum 2n + 1', k(46, 0) + k(144, 1) + k(248, 2) + tk(150, 122, `Corak umum: 2n + <tspan fill="${M}">1</tspan>`, { z: 17, b: 800, c: H }));
    },

    // ---------- T4 Bab 4 Operasi set ----------
    setSemesta() {
      return svg(300, 146, 'Set semesta ialah segi empat tepat dengan nombor 1 hingga 8. Bulatan A mengandungi 1 hingga 6, manakala 7 dan 8 di luar', `<rect x="4" y="4" width="292" height="112" rx="6"/><circle cx="128" cy="62" r="46" fill="${H}" fill-opacity=".14" stroke="${H}"/>` + tk(20, 26, 'ξ', { z: 18, b: 800 }) + tk(84, 28, 'A', { z: 17, b: 800, c: H })
        + [[112, 48, 1], [146, 48, 2], [100, 70, 3], [128, 70, 4], [156, 70, 5], [128, 94, 6]].map(([x, y, n]) => tk(x, y, n, { z: 17, b: 800, c: H })).join('') + [[216, 56, 7], [258, 84, 8]].map(([x, y, n]) => tk(x, y, n, { z: 17, b: 700 })).join('') + tk(150, 138, 'A = {1, 2, 3, 4, 5, 6}', { z: 14, b: 700, c: H }));
    },
    kesIstimewa() {
      return svg(300, 140, 'Jika B di dalam A, persilangannya ialah B. Jika A dan B terpisah, persilangannya kosong', `<rect x="4" y="4" width="140" height="96" rx="5"/><circle cx="74" cy="52" r="41"/><circle cx="82" cy="60" r="21" fill="${M}" fill-opacity=".32"/>` + tk(57, 34, 'A', { z: 15, b: 800 }) + tk(82, 65, 'B', { z: 15, b: 800 }) + tk(74, 124, 'A ∩ B = B', { z: 16, b: 800, c: M })
        + '<rect x="156" y="4" width="140" height="96" rx="5"/><circle cx="193" cy="52" r="29"/><circle cx="259" cy="52" r="29"/>' + tk(193, 57, 'A', { z: 15, b: 800 }) + tk(259, 57, 'B', { z: 15, b: 800 }) + tk(226, 124, 'A ∩ B = ∅', { z: 16, b: 800, c: M }));
    },
    kiraKesatuan() {
      const v = venn(30, 4, 240, 104, { r: 42, l: 'i', x: 0, n: 0 });
      return svg(300, 164, '18 murid berkayak, 15 murid memancing, 9 murid kedua-duanya. 9 tambah 9 tambah 6 sama dengan 24', v.s + tk(v.a[0], 61, '9', { z: 18, b: 800 }) + tk(v.i[0], 61, '9', { z: 18, b: 800, c: M }) + tk(v.b[0], 61, '6', { z: 18, b: 800 }) + tk(56, 26, 'A: 18', { z: 14, b: 800, c: H }) + tk(244, 26, 'B: 15', { z: 14, b: 800, c: B })
        + tk(150, 132, '9 + 9 + 6 = 24', { z: 19, b: 800 }) + tk(150, 156, '9 di tengah dikira sekali sahaja', { z: 13, b: 700, c: M }));
    },
    isiVenn() {
      const v = venn(4, 4, 292, 128, { r: 50, l: 'i', dy: 4, A: 'B', B: 'S' }), n = (x, y, a, t, c) => tk(x, y - 8, a, { z: 13, b: 700, c }) + tk(x, y + 14, t, { z: 19, b: 800, c });
      return svg(300, 160, 'Isi tengah 50 dahulu, kemudian B sahaja 15 dan S sahaja 20, akhir sekali luar 55', v.s + n(...v.i, '①', '50', M) + n(...v.a, '②', '15', H) + n(...v.b, '②', '20', H) + n(270, 106, '③', '55', B) + tk(150, 153, '15 + 50 + 20 + 55 = 140', { z: 16, b: 800 }));
    },
    // Kaedah letak nombor: C bulatan [x, y, r], L senarai ruang (topeng) yang dilorek, N [topeng, x, y, nombor]
    ...(() => {
      const petaV = (C, L, N, nama, kot) => {
        const id = 'rl' + (++bil), [x, y, w, h] = kot || [0, 0, 300, 200], bl = (c, f) => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${f}" stroke="none"/>`;
        let s = C.map((c, i) => `<clipPath id="${id}c${i}"><circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/></clipPath>`).join('');
        L.forEach(m => { let e = `<mask id="${id}m${m}"><rect x="0" y="0" width="300" height="220" fill="#fff" stroke="none"/>${C.map((c, i) => m >> i & 1 ? '' : bl(c, '#000')).join('')}</mask><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${M}" fill-opacity=".34" stroke="none" mask="url(#${id}m${m})"/>`; C.forEach((c, i) => { if (m >> i & 1) e = `<g clip-path="url(#${id}c${i})">${e}</g>`; }); s += e; });
        const W3 = [H, B, O]; if (kot) s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/>`;
        s += C.map((c, i) => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" stroke="${W3[i]}" stroke-width="2"/>` + tk(nama[i][1], nama[i][2], nama[i][0], { z: 17, b: 800, c: W3[i] })).join('');
        return s + N.map(([m, a, b, n]) => `<circle cx="${a}" cy="${b}" r="9.5" fill="#fffdf8" stroke="${L.includes(m) ? M : K}" stroke-width="${L.includes(m) ? 2 : 1}"/>` + tk(a, b + 5, n, { z: 14, b: 800, c: L.includes(m) ? M : G })).join('');
      };
      const dua = L => petaV([[56, 60, 36], [98, 60, 36]], L, [[1, 40, 60, 1], [3, 77, 60, 2], [2, 114, 60, 3], [0, 140, 104, 4]], [['P', 20, 28], ['Q', 134, 28]], [4, 6, 148, 112]);
      const kerja = (R, x = 164, y = 26, j = 26) => R.map(([t, c, z], i) => kr(x, y + i * j, t, { z: z || 15, b: 800, c })).join('');
      return {
        lorekInt: () => svg(300, 124, 'Ruang dinomborkan 1 hingga 4. P ialah 1, 2. Q ialah 2, 3. Nombor yang sama ialah 2, jadi lorek ruang 2', dua([3]) + kerja([['P = {1, 2}', H], ['Q = {2, 3}', B], ['∩ = sama', O], ['P ∩ Q = {2}', M, 17]])),
        lorekUni: () => svg(300, 124, 'Ruang dinomborkan 1 hingga 4. P ialah 1, 2. Q ialah 2, 3. Semua nombor ialah 1, 2, 3, jadi lorek ruang 1, 2 dan 3', dua([1, 2, 3]) + kerja([['P = {1, 2}', H], ['Q = {2, 3}', B], ['∪ = semua', O], ['P ∪ Q = {1, 2, 3}', M, 15]])),
        caraLorek: () => svg(300, 222, 'J ialah 1, 2, 4, 5. L ialah 4, 5, 6, 7. J kesatuan L ialah 1, 2, 4, 5, 6, 7. Pelengkap K ialah 1, 4, 7. Nombor yang sama ialah 1, 4, 7, jadi lorek ruang 1, 4 dan 7', petaV([[54, 60, 44], [98, 60, 44], [76, 100, 44]], [1, 5, 4], [[1, 32, 48, 1], [3, 76, 40, 2], [2, 120, 48, 3], [5, 45, 87, 4], [7, 76, 74, 5], [6, 107, 87, 6], [4, 76, 125, 7]], [['J', 12, 22], ['K', 142, 22], ['L', 126, 138]]) + kerja([['J = {1, 2, 4, 5}', H], ['L = {4, 5, 6, 7}', O], ['∪ = semua', G, 14], ['{1, 2, 4, 5, 6, 7}', M], ['K′ = {1, 4, 7}', B]], 164, 26, 27) + `<rect x="10" y="156" width="280" height="60" rx="9" fill="${M}" fill-opacity=".09" stroke="${M}" stroke-width="1.6"/>` + tk(150, 180, 'K′ ∩ (J ∪ L) = {1, 4, 7}', { z: 18, b: 800, c: M }) + tk(150, 205, '∩ = sama, lorek ruang 1, 4, 7', { z: 14.5, b: 700 })),
        kunciLorek: () => svg(300, 122, 'Kesatuan bermaksud semua nombor. Persilangan bermaksud nombor yang sama. Pelengkap bermaksud nombor di luar', [['∪', 'semua', '{1,2} ∪ {2,3}', '{1, 2, 3}', H], ['∩', 'sama', '{1,2} ∩ {2,3}', '{2}', M], ['′', 'di luar', '{1, 2}′', '{3, 4}', B]].map(([a, b, c, d, w], i) => { const x = 4 + i * 99; return kt(x, 4, 94, 114, '', w) + tk(x + 47, 36, a, { z: 28, b: 800, c: w }) + tk(x + 47, 58, b, { z: 17, b: 800, c: w }) + tk(x + 47, 82, c, { z: 12.5, b: 700 }) + tk(x + 47, 105, '= ' + d, { z: 15, b: 800, c: w }); }).join(''))
      };
    })(),
    rantauX() {
      const v = venn(4, 4, 292, 122, { r: 48, dy: 4 });
      return svg(300, 156, 'A sahaja 8, persilangan 7, B sahaja x. n(A) 15 dan n(B) 22, jadi 7 tambah x sama dengan 22', v.s + tk(v.a[0], v.a[1] + 6, '8', { z: 19, b: 800, c: H }) + tk(v.i[0], v.i[1] + 6, '7', { z: 19, b: 800, c: M }) + tk(v.b[0], v.b[1] + 6, 'x', { z: 19, b: 800, c: H }) + tk(46, 116, 'n(A) = 15', { z: 13, b: 700 }) + tk(254, 116, 'n(B) = 22', { z: 13, b: 700 }) + tk(150, 149, '7 + x = 22', { z: 17, b: 800 }));
    },

    // ---------- T4 Bab 5 Rangkaian ----------
    darjahGraf() { // Contoh 3, m/s 132
      const V = { P: [34, 34, 'd = 3', 34, 16], Q: [158, 34, 'd = 3', 158, 16], R: [220, 34, 'd = 3', 226, 16], S: [220, 110, 'd = 4', 200, 134], T: [130, 110, 'd = 3', 130, 134], U: [84, 110, 'd = 4', 62, 134] }, L = (a, b) => ln(V[a][0], V[a][1], V[b][0], V[b][1]);
      return svg(300, 166, 'Graf Contoh 3 dengan 6 bucu dan 10 tepi. Bucu S ada gelung. Darjah P 3, Q 3, R 3, S 4, T 3, U 4, jumlah 20', L('P', 'Q') + L('Q', 'R') + L('Q', 'U') + L('R', 'S') + L('R', 'T') + L('S', 'T') + L('T', 'U') + g('M34 34C40 70 56 94 84 110', { c: O, w: 2.6 }) + g('M34 34C62 50 80 76 84 110', { c: O, w: 2.6 }) + g('M220 110C262 86 268 142 220 110', { c: M, w: 2.6 }) + Object.values(V).map(p => titik(p[0], p[1], 6.5, H)).join('')
        + Object.entries(V).map(([n, p]) => tk(p[3], p[4], n + ': ' + p[2].slice(4), { z: 14, b: 800, c: H })).join('') + tk(268, 82, 'gelung', { z: 13, b: 800, c: M }) + tk(28, 92, 'berbilang', { z: 12, b: 700, c: O }) + tk(28, 106, 'tepi', { z: 12, b: 700, c: O }) + tk(150, 159, 'Jumlah darjah = 20 = 2 × 10 tepi', { z: 15, b: 800 }));
    },
    jenisGraf() {
      const t = (x, f) => { const P = [[x + 14, 78], [x + 47, 20], [x + 80, 78]]; return f(P) + P.map(p => titik(...p, 6, H)).join(''); }, E = [[0, 1], [1, 2], [2, 0]];
      const pendek = ([a, b], [c, d]) => { const l = Math.hypot(c - a, d - b), k = 9 / l; return [a + (c - a) * k, b + (d - b) * k, c - (c - a) * k, d - (d - b) * k]; };
      return svg(300, 138, 'Tiga jenis graf: graf mudah, graf terarah dengan anak panah, graf berpemberat dengan nombor', t(3, P => E.map(([a, b]) => ln(...P[a], ...P[b])).join('')) + t(103, P => E.map(([a, b]) => panah(...pendek(P[a], P[b]), { c: M, w: 2.2 })).join('')) + t(203, P => E.map(([a, b]) => ln(...P[a], ...P[b])).join('') + tk(219, 46, '25', { b: 800, c: M, z: 15 }) + tk(281, 46, '10', { b: 800, c: M, z: 15 }) + tk(250, 95, '19', { b: 800, c: M, z: 15 }))
        + [['Mudah', 'tiada gelung', 50], ['Terarah', 'ada arah', 150], ['Berpemberat', 'ada nilai', 250]].map(([a, b, x]) => tk(x, 115, a, { z: 14, b: 800 }) + tk(x, 132, b, { z: 12.5 })).join(''));
    },
    pokokMin() { // Contoh 13, m/s 141
      const V = { Q: [92, 30], R: [208, 30], P: [28, 122], T: [150, 122], S: [272, 122] }, E = [['Q', 'R', 20, 150, 22], ['P', 'Q', 25, 46, 74], ['R', 'S', 17, 256, 74], ['Q', 'T', 10, 134, 72, 1], ['R', 'T', 12, 167, 72, 1], ['P', 'T', 19, 90, 142, 1], ['T', 'S', 14, 210, 142, 1]];
      return svg(300, 178, 'Pokok berpemberat minimum bagi Contoh 13: tepi 10, 12, 14 dan 19, jumlah 55. Tepi 25, 20 dan 17 dibuang', E.map(([a, b, n, x, y, p]) => ln(...V[a], ...V[b], p ? { c: H, w: 4.4 } : { c: '#b9a99d', w: 1.8, p: '5 5' }) + tk(x, y, n, { z: 16, b: 800, c: p ? H : K })).join('') + Object.entries(V).map(([n, p]) => bul(...p, 11, G, { k: 1 }) + tk(p[0], p[1] + 5, n, { z: 14, b: 800 })).join('') + tk(150, 171, 'Jumlah = 10 + 12 + 14 + 19 = 55', { z: 16, b: 800, c: H }));
    },
    laluanPendek() { // Contoh 8, m/s 138
      const V = { 1: [150, 18], 2: [40, 88], 3: [262, 46], 4: [256, 112], 5: [136, 142] }, E = [[1, 2, 600, 72, 48, 1], [1, 3, 500, 214, 22], [2, 3, 900, 150, 52], [2, 4, 800, 172, 93], [3, 4, 500, 281, 84], [4, 5, 500, 208, 141], [2, 5, 500, 72, 128, 1]];
      const pd = ([a, b], [c, d]) => { const l = Math.hypot(c - a, d - b), k = 13 / l; return [a + (c - a) * k, b + (d - b) * k, c - (c - a) * k, d - (d - b) * k]; }, sub = ['', '₁', '₂', '₃', '₄', '₅'];
      return svg(300, 186, 'Dari v1 ke v5: laluan v1 ke v2 ke v5 paling pendek, 600 tambah 500 sama dengan 1100 meter', E.map(([a, b, n, x, y, p]) => panah(...pd(V[a], V[b]), p ? { c: H, w: 4 } : { c: '#a8978b', w: 1.8 }) + tk(x, y, n, { z: 14, b: 800, c: p ? H : K })).join('') + Object.entries(V).map(([n, p]) => bul(...p, 12, n === '1' || n === '5' ? M : G, { k: 1 }) + tk(p[0], p[1] + 5, 'v' + sub[n], { z: 13, b: 800 })).join('') + tk(150, 178, '600 + 500 = 1 100 m', { z: 16, b: 800, c: H }));
    },

    // ---------- T4 Bab 6 Ketaksamaan linear ----------
    // Rajah asal yang dilukis semula supaya label lebih jelas
    net() { // Contoh 1, m/s 131
      const V = { 6: [44, 40], 1: [110, 22], 2: [196, 22], 3: [262, 74], 4: [196, 126], 5: [110, 126] }, E = [[1, 2], [1, 5], [2, 3], [2, 4], [3, 4], [4, 5], [5, 6]];
      return svg(300, 172, 'Graf dengan 6 bucu 1 hingga 6 dan 7 tepi', E.map(([a, b]) => ln(...V[a], ...V[b], { c: O, w: 3 })).join('') + Object.entries(V).map(([n, p]) => bul(...p, 13, M) + tk(p[0], p[1] + 5, n, { z: 14, b: 800, c: '#fff' })).join('') + tk(90, 166, 'n(V) = 6 bucu', { z: 15, b: 800, c: M }) + tk(218, 166, 'n(E) = 7 tepi', { z: 15, b: 800, c: O }));
    },
    tree() { // Contoh 12(a), m/s 141
      const t = (x, E, c) => { const V = [[14, 46], [58, 12], [112, 36], [42, 98], [98, 92]].map(p => [p[0] + x, p[1]]); return E.map(([a, b, d]) => ln(...V[a], ...V[b], d ? { c: '#c9b8aa', w: 1.6, p: '4 5' } : { c, w: 3 })).join('') + V.map(p => titik(...p, 6, G)).join(''); };
      return svg(300, 146, 'Kiri: graf asal 5 bucu dan 7 tepi. Kanan: pokok, iaitu 3 tepi dibuang, tinggal 4 tepi', t(2, [[0, 1], [1, 2], [0, 2], [0, 3], [2, 3], [2, 4], [3, 4]], O) + panah(130, 58, 160, 58, { w: 2.4 }) + t(170, [[0, 1], [1, 2], [0, 2, 1], [0, 3, 1], [2, 3], [2, 4, 1], [3, 4]], H) + tk(68, 122, 'Graf', { z: 15, b: 800, c: O }) + tk(68, 140, '5 bucu, 7 tepi', { z: 13 }) + tk(234, 122, 'Pokok', { z: 15, b: 800, c: H }) + tk(234, 140, '5 bucu, 4 tepi', { z: 13 }));
    },
    reg() {
      const X = x => 34 + x * 46, Y = y => 142 - y * 24;
      return svg(300, 164, 'Garis y = mx + c. Di rantau atas garis, y lebih besar daripada mx + c. Di rantau bawah garis, y kurang daripada mx + c', poli([[X(0), Y(1)], [X(4.2), Y(5.2)], [X(0), Y(5.2)]], { f: O, fo: .16, s: 1 }) + poli([[X(0), Y(1)], [X(4.2), Y(5.2)], [X(4.9), Y(5.2)], [X(4.9), Y(0)], [X(0), Y(0)]], { f: H, fo: .18, s: 1 }) + panah(X(0), Y(0), 284, Y(0), { h: 7 }) + panah(X(0), Y(0), X(0), 6, { h: 7 }) + ln(X(0), Y(1), X(4.2), Y(5.2), { c: M, w: 3.4 }) + tk(X(1.15), Y(4.2), 'y &gt; mx + c', { z: 16, b: 800, c: O }) + tk(X(3.35), Y(1.3), 'y &lt; mx + c', { z: 16, b: 800, c: H }) + tk(X(1.15), Y(3.45), 'rantau atas', { z: 13, b: 700, c: O }) + tk(X(3.35), Y(.55), 'rantau bawah', { z: 13, b: 700, c: H }) + tk(290, Y(0) + 16, 'x') + tk(18, 16, 'y') + tk(22, Y(1) + 5, 'c', { z: 14 }));
    },
    sys() { // Contoh 11, m/s 170
      const X = x => 40 + x * 46, Y = y => 142 - y * 30;
      return svg(300, 166, 'Rantau sepunya R dibatasi oleh 2y ≥ x, x + y kurang daripada 4 dan x ≥ 0', poli([[X(0), Y(0)], [X(8 / 3), Y(4 / 3)], [X(0), Y(4)]], { f: H, fo: .25, s: 1 }) + panah(X(0), Y(0), 286, Y(0), { h: 7 }) + panah(X(0), Y(0), X(0), 6, { h: 7 }) + ln(X(0), Y(0), X(4.6), Y(2.3), { c: M, w: 3 }) + ln(X(0), Y(4), X(4), Y(0), { c: B, w: 3, p: '7 6' }) + tk(X(4.6) + 6, Y(2.3) - 10, '2y = x', { z: 15, b: 800, c: M }) + tk(X(1.7) + 34, Y(3) + 2, 'x + y = 4', { z: 15, b: 800, c: B }) + tk(X(.8), Y(1.7), 'R', { z: 22, b: 800, c: H }) + tk(X(4), Y(0) + 18, '4', { z: 13 }) + tk(28, Y(4) + 5, '4', { z: 13 }) + tk(56, 14, 'y') + tk(290, Y(0) + 18, 'x'));
    },
    frasaSimbol() {
      const X = x => 176 + x * 11.2, b = (i, t, s, isi, k) => { const y = 34 + i * 40, c = k > 0 ? H : M; return kr(2, y - 2, t, { z: 13, b: 700 }) + kr(2, y + 14, s, { z: 15, b: 800, c }) + ln(158, y, 296, y, { w: 1.6 }) + tk(X(5), y + 20, '5', { z: 13 }) + panah(X(5), y, k > 0 ? 296 : 158, y, { c, w: 4, h: 9 }) + bul(X(5), y, 6, c, { k: !isi, w: 2.6 }); };
      return svg(300, 180, 'Melebihi 5: x lebih besar daripada 5. Kurang daripada 5. Sekurang-kurangnya 5: 5 termasuk. Selebih-lebihnya 5: 5 termasuk', b(0, 'melebihi 5', 'x &gt; 5', 0, 1) + b(1, 'kurang daripada 5', 'x &lt; 5', 0, -1) + b(2, 'sekurang-kurangnya 5', 'x ≥ 5', 1, 1) + b(3, 'selebih-lebihnya 5', 'x ≤ 5', 1, -1));
    },
    bajetBeli() {
      return svg(300, 142, 'x buku rujukan kali RM14 ialah 14x, y buku latihan kali RM9 ialah 9y, jumlahnya kurang daripada atau sama dengan 100', kt(4, 4, 134, 62, ['x buku rujukan', 'RM14 × x = 14x'], H, { z: 16, z2: 14, b2: 700, c2: G, j: 22 }) + kt(162, 4, 134, 62, ['y buku latihan', 'RM9 × y = 9y'], O, { z: 16, z2: 14, b2: 700, c2: G, j: 22 }) + tk(150, 42, '+', { z: 20, b: 800 }) + panah(71, 70, 110, 92, { w: 2 }) + panah(229, 70, 150, 92, { w: 2 }) + tk(150, 118, '<tspan fill="' + H + '">14x</tspan> + <tspan fill="' + O + '">9y</tspan> ≤ 100', { z: 24, b: 800 }) + tk(150, 138, 'maksimum RM100', { z: 13, b: 700, c: M }));
    },
    paduSempang() {
      const k = (x, p, isi, a, b, c) => panah(x + 12, 104, x + 128, 104, { h: 6 }) + panah(x + 12, 104, x + 12, 8, { h: 6 }) + ln(x + 18, 98, x + 112, 24, { c, w: 3.4, p: p ? '8 7' : '' }) + bul(x + 65, 61, 6.5, c, { k: !isi, w: 2.6 }) + tk(x + 68, 128, a, { z: 14, b: 800, c }) + tk(x + 68, 147, b, { z: 13, b: 700 });
      return svg(300, 154, 'Garis padu bagi simbol lebih besar atau sama dan kurang atau sama: titik pada garis dikira. Garis sempang bagi simbol lebih besar dan kurang: titik pada garis tidak dikira', k(2, 0, 1, '≥ atau ≤', 'titik dikira', H) + k(154, 1, 0, '&gt; atau &lt;', 'titik tidak dikira', M));
    },
    langkahLorek() {
      const k = (x, n, t, d, l) => { const X = v => x + 8 + v * 18, Y = v => 88 - v * 18; return (l ? poli([[X(0), Y(0)], [X(8 / 3), Y(4 / 3)], [X(0), Y(4)]], { f: H, fo: .3, s: 1 }) : '') + panah(X(0), Y(0), x + 94, Y(0), { h: 5 }) + panah(X(0), Y(0), X(0), 10, { h: 5 }) + ln(X(0), Y(0), X(4.4), Y(2.2), { c: H, w: 2.6 }) + ln(X(0), Y(4), X(4), Y(0), { c: M, w: 2.6, p: d ? '6 5' : '' }) + tk(x + 47, 112, n, { z: 16, b: 800 }) + tk(x + 47, 131, t, { z: 12.5, b: 700 }); };
      return svg(300, 138, 'Langkah 1 lukis garis, langkah 2 pilih padu atau sempang, langkah 3 lorek rantau sepunya. Contoh 11', k(2, '①', 'lukis garis', 0, 0) + k(103, '②', 'padu/sempang', 1, 0) + k(204, '③', 'lorek rantau', 1, 1));
    },
    titikBoleh() {
      const m = (x, y, ok) => bul(x, y, 5, ok ? H : M) + tk(x + 15, y + 6, ok ? '✓' : '✗', { z: 17, b: 800, c: ok ? H : M });
      return svg(300, 172, 'Titik dalam rantau dan pada garis padu boleh. Titik pada garis sempang dan di luar rantau tidak boleh', poli([[40, 142], [232, 142], [136, 46]], { f: H, fo: .16, s: 1 }) + panah(40, 142, 280, 142, { h: 7 }) + panah(40, 142, 40, 12, { h: 7 }) + ln(40, 142, 160, 22, { c: G, w: 3 }) + ln(112, 22, 232, 142, { c: G, w: 3, p: '8 7' }) + m(130, 112, 1) + m(80, 102, 1) + m(186, 96, 0) + m(240, 62, 0) + kr(48, 72, 'garis', { z: 12.5 , b: 700 }) + kr(48, 87, 'padu', { z: 12.5, b: 700 }) + kr(218, 108, 'garis', { z: 12.5, b: 700 }) + kr(218, 123, 'sempang', { z: 12.5, b: 700 }) + tk(262, 86, 'di luar', { z: 13, b: 700 }) + tk(136, 134, 'dalam rantau', { z: 12.5, b: 700, c: H }) + tk(100, 166, '✓ boleh', { z: 14, b: 800, c: H }) + tk(206, 166, '✗ tidak boleh', { z: 14, b: 800, c: M }));
    },
    bucuMaks() { // Contoh 14, m/s 173: x + y ≤ 20, 2y ≤ x
      const X = x => 40 + x * 10.4, Y = y => 142 - y * 9.6, G8 = '#8a7a6e';
      return svg(300, 186, 'Rantau berlorek bagi x tambah y tidak melebihi 20 dan 2y tidak melebihi x. Apabila y ialah 5, x antara 10 hingga 15', poli([[X(0), Y(0)], [X(20), Y(0)], [X(40 / 3), Y(20 / 3)]], { f: H, fo: .22, s: 1 }) + panah(X(0), Y(0), 286, Y(0), { h: 7 }) + panah(X(0), Y(0), X(0), 8, { h: 7 }) + ln(X(8), Y(12), X(20), Y(0), { c: B, w: 2.6 }) + ln(X(0), Y(0), X(20), Y(10), { c: M, w: 2.6 }) + ln(X(0), Y(5), X(10), Y(5), { p: '4 5', w: 1.4, c: G8 }) + ln(X(10), Y(5), X(15), Y(5), { c: O, w: 5 }) + ln(X(10), Y(5), X(10), Y(0), { p: '4 5', w: 1.6 }) + ln(X(15), Y(5), X(15), Y(0), { p: '4 5', w: 1.6 }) + titik(X(10), Y(5), 5, O) + titik(X(15), Y(5), 5, O) + tk(X(8) + 54, Y(12) + 4, 'x + y = 20', { z: 14, b: 800, c: B }) + tk(X(20) + 16, Y(10) - 6, '2y = x', { z: 14, b: 800, c: M }) + tk(28, Y(5) + 5, '5', { z: 13, b: 700 }) + tk(X(10), 159, '10', { z: 14, b: 800, c: O }) + tk(X(15), 159, '15', { z: 14, b: 800, c: O }) + tk(X(20), 159, '20', { z: 13 }) + kr(48, 18, 'y (lelaki)', { z: 13, b: 700 }) + tk(150, 180, 'y = 5: x dari 10 hingga 15 (perempuan)', { z: 14, b: 800 }));
    },

    // ---------- T4 Bab 7 Graf gerakan ----------
    paksiJM() {
      const X = x => 60 + x * 72, Y = y => 126 - y * .54;
      return svg(300, 172, 'Paksi mengufuk ialah masa dan paksi mencancang ialah jarak. Titik (2, 160) bermaksud selepas 2 jam, jarak 160 km', panah(60, 126, 288, 126, { h: 8 }) + panah(60, 126, 60, 10, { h: 8 }) + ln(X(2), Y(0), X(2), Y(160), { p: '5 5', w: 1.6 }) + ln(X(0), Y(160), X(2), Y(160), { p: '5 5', w: 1.6 }) + titik(X(2), Y(160), 7, M) + tk(X(2), 144, '2', { z: 14, b: 700 }) + tk(52, Y(160) + 5, '160', { z: 14, b: 700, a: 'end' }) + kr(70, 20, 'Jarak (km)', { z: 15, b: 800, c: O }) + tk(250, 163, 'Masa (jam)', { z: 15, b: 800, c: H }) + kr(X(2) + 12, Y(160) - 4, '2 jam,', { z: 14, b: 700, c: M }) + kr(X(2) + 12, Y(160) + 14, '160 km', { z: 14, b: 700, c: M }));
    },
    dt() {
      const Y0 = 130;
      return svg(300, 172, 'Garis naik: bergerak. Garis mendatar: pegun. Garis turun: kembali', panah(34, Y0, 292, Y0, { h: 7 }) + panah(34, Y0, 34, 8, { h: 7 }) + ln(34, Y0, 112, 48, { c: H, w: 4 }) + ln(112, 48, 188, 48, { c: O, w: 4 }) + ln(188, 48, 262, Y0, { c: M, w: 4 }) + ln(112, 48, 112, Y0, { p: '4 5', w: 1.3 }) + ln(188, 48, 188, Y0, { p: '4 5', w: 1.3 }) + tk(76, 150, 'bergerak', { z: 14, b: 800, c: H }) + tk(150, 150, 'pegun', { z: 14, b: 800, c: O }) + tk(226, 150, 'kembali', { z: 14, b: 800, c: M }) + kr(42, 20, 'Jarak', { b: 700 }) + tk(276, 168, 'Masa', { b: 700 }) + tk(150, 38, 'jarak tidak berubah', { z: 13, b: 700, c: O }));
    },
    curamLaju() { // Contoh 4, m/s 188
      const X = x => 44 + x * 58, Y = y => 134 - y * .72;
      return svg(300, 172, 'Kereta 150 km dalam 2 jam, laju 75 km/j. Bas persiaran 150 km dalam 3 jam pada arah bertentangan, laju 50 km/j', panah(44, 134, 288, 134, { h: 7 }) + panah(44, 134, 44, 8, { h: 7 }) + ln(X(2), Y(0), X(2), Y(150), { p: '4 5', w: 1.4 }) + ln(X(0), Y(150), X(3), Y(0), { c: H, w: 4 }) + ln(X(0), Y(0), X(2), Y(150), { c: M, w: 4 }) + kr(X(2) + 8, Y(150) + 4, 'Kereta: 75 km/j', { z: 14, b: 800, c: M }) + kr(X(2) + 8, Y(150) + 21, 'lebih curam', { z: 13, b: 700, c: M }) + kr(X(2) + 22, Y(60) + 4, 'Bas: 50 km/j', { z: 14, b: 800, c: H }) + tk(X(2), 152, '2 jam', { z: 13, b: 700 }) + tk(X(3), 152, '3 jam', { z: 13, b: 700 }) + tk(38, Y(150) + 5, '150', { z: 13, a: 'end' }) + kr(52, 16, 'km', { z: 13, b: 700 }) + tk(150, 169, 'Beza laju = 75 − 50 = 25 km/j', { z: 14, b: 800 }));
    },
    lajuPurata() { // Praktis Kendiri 7.1b soalan 1, m/s 190
      const X = x => 44 + x * 86, Y = y => 126 - y * 1.04;
      return svg(300, 176, '50 km dalam 0.75 jam, berhenti 0.75 jam, 50 km lagi dalam 1 jam. Jumlah 100 km dalam 2.5 jam', panah(44, 126, 290, 126, { h: 7 }) + panah(44, 126, 44, 6, { h: 7 }) + garis([[X(0), Y(0)], [X(.75), Y(50)]], { c: H, w: 4 }) + garis([[X(.75), Y(50)], [X(1.5), Y(50)]], { c: O, w: 4 }) + garis([[X(1.5), Y(50)], [X(2.5), Y(100)]], { c: H, w: 4 }) + [[.75, 50], [1.5, 50], [2.5, 100]].map(([v, h]) => ln(X(v), Y(0), X(v), Y(h), { p: '4 5', w: 1.2 }) + tk(X(v), 144, v, { z: 13 })).join('') + tk(38, Y(50) + 5, '50', { z: 13, a: 'end' }) + tk(38, Y(100) + 5, '100', { z: 13, a: 'end' }) + tk(X(1.12), Y(50) - 8, 'berhenti', { z: 13, b: 800, c: O }) + kr(52, 18, 'km', { z: 13, b: 700 }) + tk(284, 144, 'jam', { z: 13, b: 700 }) + tk(150, 170, '100 km dalam 2.5 jam = 40 km/j', { z: 15, b: 800 }));
    },
    tukarUnit() {
      const b = (y, a, k, c, e, w) => kt(2, y, 84, 40, a, w, { z: 16 }) + panah(90, y + 20, 212, y + 20, { c: G, w: 2.2 }) + tk(150, y + 12, k, { z: 14, b: 800 }) + kt(216, y, 82, 40, c, w, { z: 16 }) + tk(150, y + 58, e, { z: 14, b: 700, c: w });
      return svg(300, 142, 'minit bahagi 60 menjadi jam: 15 minit ialah 0.25 jam. m/s darab 3600 bahagi 1000 menjadi km/j: 6.25 m/s ialah 22.5 km/j', b(4, 'minit', '÷ 60', 'jam', '15 minit = 0.25 jam', H) + b(76, 'm/s', '× 3 600 ÷ 1 000', 'km/j', '6.25 m/s = 22.5 km/j', O));
    },
    paksiLM() {
      const X = x => 60 + x * 52, Y = y => 126 - y * 4.3;
      return svg(300, 172, 'Paksi mengufuk ialah masa dan paksi mencancang ialah laju. Titik (2, 20) bermaksud pada saat ke-2, laju 20 m/s', panah(60, 126, 288, 126, { h: 8 }) + panah(60, 126, 60, 10, { h: 8 }) + ln(X(2), Y(0), X(2), Y(20), { p: '5 5', w: 1.6 }) + ln(X(0), Y(20), X(2), Y(20), { p: '5 5', w: 1.6 }) + titik(X(2), Y(20), 7, M) + tk(X(2), 144, '2', { z: 14, b: 700 }) + tk(52, Y(20) + 5, '20', { z: 14, b: 700, a: 'end' }) + kr(70, 20, 'Laju (m/s)', { z: 15, b: 800, c: O }) + tk(262, 163, 'Masa (s)', { z: 15, b: 800, c: H }) + kr(X(2) + 12, Y(20) - 4, 'saat ke-2,', { z: 14, b: 700, c: M }) + kr(X(2) + 12, Y(20) + 14, 'laju 20 m/s', { z: 14, b: 700, c: M }));
    },
    vt() {
      const Y0 = 130;
      return svg(300, 172, 'Garis naik: pecutan. Garis mendatar: laju seragam. Garis turun: nyahpecutan', panah(28, Y0, 292, Y0, { h: 7 }) + panah(28, Y0, 28, 8, { h: 7 }) + ln(28, Y0, 96, 48, { c: H, w: 4 }) + ln(96, 48, 184, 48, { c: O, w: 4 }) + ln(184, 48, 262, Y0, { c: M, w: 4 }) + ln(96, 48, 96, Y0, { p: '4 5', w: 1.3 }) + ln(184, 48, 184, Y0, { p: '4 5', w: 1.3 }) + tk(60, 150, 'pecutan', { z: 14, b: 800, c: H }) + tk(140, 150, 'seragam', { z: 14, b: 800, c: O }) + tk(230, 150, 'nyahpecutan', { z: 14, b: 800, c: M }) + kr(36, 20, 'Laju', { b: 700 }) + tk(276, 168, 'Masa', { b: 700 }) + tk(140, 38, 'laju tetap', { z: 13, b: 700, c: O }));
    },
    pecutanCuram() {
      const X = x => 46 + x * 30, Y = y => 136 - y * 2.9;
      return svg(300, 192, 'Laju bertambah dari 20 kepada 40 m/s dalam 5 saat: naik 20, ke kanan 5, pecutan 4 m/s²', panah(46, 136, 232, 136, { h: 7 }) + panah(46, 136, 46, 8, { h: 7 }) + ln(X(0), Y(20), X(5), Y(20), { c: O, w: 2, p: '5 5' }) + ln(X(5), Y(20), X(5), Y(40), { c: M, w: 2, p: '5 5' }) + ln(X(0), Y(20), X(5), Y(40), { c: H, w: 4 }) + tk(X(2.5), Y(20) + 18, 'masa 5 s', { z: 14, b: 800, c: O }) + kr(X(5) + 8, Y(30) - 2, 'laju naik', { z: 14, b: 800, c: M }) + kr(X(5) + 8, Y(30) + 16, '20 m/s', { z: 14, b: 800, c: M }) + tk(38, Y(20) + 5, '20', { z: 13, a: 'end' }) + tk(38, Y(40) + 5, '40', { z: 13, a: 'end' }) + tk(X(5), 154, '5', { z: 13 }) + tk(62, 173, 'Pecutan =', { z: 15, b: 800, a: 'middle' }) + pec(116, 168, '20', '5', 26, { z: 15, b: 800 }) + kr(138, 173, '= 4 m/s²', { z: 15, b: 800, c: H }));
    },
    luasJarak() { // Contoh 14(c), m/s 201
      const X = x => 40 + x * 15.4, Y = y => 124 - y * 1.75, L = (a, p, b, q, c) => poli([[X(a), Y(0)], [X(a), Y(p)], [X(b), Y(q)], [X(b), Y(0)]], { f: c, fo: .22, s: 1 });
      return svg(300, 168, 'Luas tiga bahagian di bawah graf laju-masa: 150 m, 200 m dan 250 m, jumlah jarak 600 m', L(0, 20, 5, 40, O) + L(5, 40, 10, 40, H) + L(10, 40, 15, 60, B) + panah(40, 124, 292, 124, { h: 7 }) + panah(40, 124, 40, 4, { h: 7 }) + garis([[X(0), Y(20)], [X(5), Y(40)], [X(10), Y(40)], [X(15), Y(60)]], { c: G, w: 3.4 }) + ln(X(5), Y(0), X(5), Y(40), { p: '4 5', w: 1.4 }) + ln(X(10), Y(0), X(10), Y(40), { p: '4 5', w: 1.4 }) + ln(X(15), Y(0), X(15), Y(60), { w: 1.6 }) + tk(X(2.5), Y(9), '150 m', { z: 15, b: 800, c: O }) + tk(X(7.5), Y(15), '200 m', { z: 15, b: 800, c: H }) + tk(X(12.5), Y(18), '250 m', { z: 15, b: 800, c: B }) + [5, 10, 15].map(v => tk(X(v), 142, v + ' s', { z: 13 })).join('') + [20, 40, 60].map(v => tk(34, Y(v) + 5, v, { z: 13, a: 'end' })).join('') + kr(48, 16, 'm/s', { z: 13, b: 700 }) + tk(150, 163, 'Jarak = 150 + 200 + 250 = 600 m', { z: 15, b: 800 }));
    },

    // ---------- T4 Bab 8 Serakan data tak terkumpul ----------
    serakanDua() { // Contoh 2, m/s 217
      const X = x => 22 + (x - 8) * 37, b = (y, D, c, t) => gnombor(8, 294, y, [8, 9, 10, 11, 12, 13, 14, 15], X) + D.map(([v, n]) => Array.from({ length: n }, (_, i) => bul(X(v), y - 8 - i * 10.5, 4.4, c, { w: 0 })).join('')).join('') + kr(4, y - 62, t, { z: 14, b: 800, c });
      return svg(300, 210, 'Skor kuiz Sains dari 8 hingga 15, beza 7. Skor kuiz Matematik dari 9 hingga 15, beza 6', b(74, [[8, 1], [9, 3], [10, 3], [11, 5], [12, 4], [13, 2], [14, 1], [15, 1]], M, 'Sains: 15 − 8 = 7') + b(184, [[9, 1], [10, 1], [11, 5], [12, 6], [13, 4], [14, 2], [15, 1]], H, 'Matematik: 15 − 9 = 6'));
    },
    aliAbu() { // Contoh 11, m/s 224
      const X = x => 66 + (x - 40) * 4.3, b = (y, n, D, c, t) => { const k = {}; return kr(2, y - 26, n, { z: 15, b: 800, c }) + gnombor(48, 296, y, [40, 50, 60, 70, 80, 90], X) + D.map(d => { k[d] = (k[d] || 0) + 1; return bul(X(d), y - 1 - k[d] * 12, 5.5, c, { w: 0 }); }).join('') + tk(150, y + 37, t, { z: 13, b: 700, c }); };
      return svg(300, 180, 'Markah Aiman 40, 70, 90, 85, 64 berselerak. Markah John 80, 65, 73, 58, 73 lebih rapat', b(46, 'Aiman', [40, 70, 90, 85, 64], M, 'julat = 90 − 40 = 50') + b(138, 'John', [80, 65, 73, 58, 73], H, 'julat = 80 − 58 = 22'));
    },
    dot() { // m/s 215: skor kuiz Biologi, markah Prinsip Perakaunan
      const X = x => 16 + x * 19, D = [2, 1, 2, 3, 2, 2, 2, 4, 2];
      return svg(300, 152, 'Plot titik skor 0 hingga 8 bagi 20 orang murid dan plot batang-dan-daun, kekunci 2, 7 bermaksud 27', tk(92, 14, 'Plot titik', { z: 14, b: 800, c: H }) + gnombor(6, 182, 106, [0, 1, 2, 3, 4, 5, 6, 7, 8], X) + D.map((n, v) => Array.from({ length: n }, (_, i) => bul(X(v), 95 - i * 17, 5.6, H, { w: 0 })).join('')).join('') + tk(246, 14, 'Batang', { z: 13, b: 800, c: O }) + tk(246, 29, 'dan daun', { z: 13, b: 800, c: O }) + ln(220, 38, 220, 126, { w: 1.6 }) + [['2', '7 9'], ['3', '1 2 4 5 …'], ['4', '0 0 1 2 …'], ['5', '2 2 2 3 4']].map(([a, b], i) => tk(210, 54 + i * 22, a, { z: 15, b: 800, c: O }) + kr(227, 54 + i * 22, b, { z: 14, b: 700 })).join('') + tk(92, 146, 'satu titik = satu cerapan', { z: 13 }) + tk(246, 146, '2 | 7 = 27', { z: 13 }));
    },
    minMedian() { // data Contoh 7 dan Contoh 8, m/s 221-222
      const b = (x, y, l, D, k) => D.map((d, i) => `<rect x="${x + i * l}" y="${y}" width="${l - 3}" height="30" rx="6" fill="${H}" fill-opacity="${k.includes(i) ? .9 : .08}" stroke="${H}"/>` + tk(x + (l - 3) / 2 + i * l, y + 21, d, { z: 15, b: 800, c: k.includes(i) ? '#fff' : G })).join('');
      return svg(300, 186, '5 data 2, 4, 5, 5, 6: median ialah 5. 10 data: median ialah purata 10 dan 13, iaitu 11.5', tk(150, 14, 'N ganjil: ambil yang tengah', { z: 13, b: 700 }) + b(62, 22, 36, [2, 4, 5, 5, 6], [2]) + tk(150, 72, 'median = 5', { z: 15, b: 800, c: H }) + tk(150, 104, 'N genap: purata dua yang tengah', { z: 13, b: 700 }) + b(5, 112, 29, [5, 7, 8, 8, 10, 13, 15, 16, 16, 20], [4, 5]) + tk(78, 169, 'median =', { z: 15, b: 800, c: H }) + pec(148, 164, '10 + 13', '2', 60, { z: 14, b: 800, c: H }) + kr(186, 169, '= 11.5', { z: 15, b: 800, c: H }));
    },
    julatGaris() { // Contoh 3, m/s 219
      const X = x => 34 + (x - 14) * 9.4, D = [34, 23, 14, 26, 40, 25, 20];
      return svg(300, 116, 'Data 34, 23, 14, 26, 40, 25, 20. Julat ialah 40 tolak 14 sama dengan 26', gnombor(14, 294, 76, [14, 20, 30, 40], X) + D.map(d => bul(X(d), 63, 4.6, d === 14 || d === 40 ? M : H, { w: 0 })).join('') + panah(X(14), 38, X(40), 38, { c: M, w: 2.4, dua: 1 }) + tk(X(27), 28, 'julat = 40 − 14 = 26', { z: 15, b: 800, c: M }) + tk(X(14), 111, 'terkecil', { z: 13, b: 700, c: M }) + tk(X(40) - 8, 111, 'terbesar', { z: 13, b: 700, c: M }));
    },
    box() { // m/s 226: 35, 45, 57, 68, 75
      const X = x => 28 + (x - 35) * 6.1;
      return svg(300, 150, 'Plot kotak markah 15 orang murid: minimum 35, kuartil pertama 45, median 57, kuartil ketiga 68, maksimum 75', `<rect x="${X(45)}" y="38" width="${X(68) - X(45)}" height="42" fill="${H}" fill-opacity=".2" stroke="${H}" stroke-width="2.6"/>` + ln(X(35), 59, X(45), 59, { w: 2.4 }) + ln(X(68), 59, X(75), 59, { w: 2.4 }) + titik(X(35), 59, 4.5) + titik(X(75), 59, 4.5) + ln(X(57), 38, X(57), 80, { c: M, w: 3.4 }) + panah(X(45), 24, X(68), 24, { c: H, dua: 1, w: 2 }) + tk(X(56.5), 16, 'Q₃ − Q₁ = 68 − 45 = 23', { z: 14, b: 800, c: H }) + gnombor(X(32), X(79), 98, [35, 45, 57, 68, 75], X) + [[35, 'min'], [45, 'Q₁'], [57, 'median'], [68, 'Q₃'], [75, 'maks']].map(([x, t]) => tk(X(x), 140, t, { z: 14, b: 800, c: x === 57 ? M : H })).join(''));
    },
    boxLonggok() { // Contoh 11, m/s 214: 80, 116, 123, 128, 150
      const X = x => 20 + (x - 80) * 3.7;
      return svg(300, 156, 'Plot kotak jisim belimbing: minimum 80, kuartil pertama 116, median 123, kuartil ketiga 128, maksimum 150. Bahagian kiri kotak lebih besar, pencong ke kiri', `<rect x="${r1(X(116))}" y="34" width="${r1(X(128) - X(116))}" height="42" fill="${H}" fill-opacity=".2" stroke="${H}" stroke-width="2.6"/>` + ln(X(80), 55, X(116), 55, { w: 2.4 }) + ln(X(128), 55, X(150), 55, { w: 2.4 }) + titik(X(80), 55, 4.5) + titik(X(150), 55, 4.5) + ln(X(123), 34, X(123), 76, { c: M, w: 3.4 }) + tk(X(119.5), 24, '7', { z: 14, b: 800, c: H }) + tk(X(125.5), 24, '5', { z: 14, b: 800, c: O }) + ln(8, 94, 296, 94, { w: 1.8 }) + [80, 100, 120, 140].map(v => ln(X(v), 90, X(v), 98, { w: 1.6 }) + tk(X(v), 113, v, { z: 13 })).join('') + tk(X(80), 44, 'min', { z: 13, b: 800, c: H }) + tk(X(150) - 4, 44, 'maks', { z: 13, b: 800, c: H }) + tk(X(110), 70, 'Q₁', { z: 14, b: 800, c: H }) + tk(X(133), 70, 'Q₃', { z: 14, b: 800, c: H }) + tk(150, 134, 'Q₁ = 116, median = 123, Q₃ = 128', { z: 14, b: 700 }) + tk(150, 152, 'kiri lebih besar → pencong ke kiri', { z: 14, b: 800, c: M }));
    },
    pencilan() { // buku teks m/s 224: 10, 11, 11, 14, 18, 20, 21, 21, 25, 40
      const X = x => 12 + (x - 8) * 8.5, D = [10, 11, 11, 14, 18, 20, 21, 21, 25, 40], n = {};
      return svg(300, 156, 'Data dengan pencilan 40: julat 30, tetapi julat antara kuartil hanya 10', D.map(d => { n[d] = (n[d] || 0) + 1; return bul(X(d), 96 - n[d] * 13, 5.5, d === 40 ? M : H, { w: 0 }); }).join('') + gnombor(12, 296, 96, [10, 20, 30, 40], X) + tk(297, 66, 'pencilan', { z: 13, b: 800, c: M, a: 'end' }) + panah(X(10), 44, X(40), 44, { c: M, dua: 1, w: 2 }) + tk(X(25), 36, 'julat = 30 (terlalu besar)', { z: 14, b: 800, c: M }) + panah(X(11), 130, X(21), 130, { c: H, dua: 1, w: 2 }) + kr(X(22), 135, 'julat antara kuartil = 10', { z: 13, b: 800, c: H }) + '');
    },
    jarakMin() { // Contoh 7, m/s 221: 2, 4, 5, 5, 6; min 4.4
      const X = x => 22 + x * 38, n = {};
      return svg(300, 212, 'Data 2, 4, 5, 5, 6 dengan min 4.4. Beza daripada min ialah −2.4, −0.4, 0.6, 0.6 dan 1.6. Purata kuasa duanya 1.84', ln(X(4.4), 21, X(4.4), 94, { c: M, w: 2.6, p: '6 5' }) + tk(X(4.4), 15, 'min = 4.4', { z: 14, b: 800, c: M }) + panah(X(4.4) - 3, 42, X(2) + 6, 42, { c: O, w: 2.2 }) + panah(X(4.4) + 3, 42, X(6) - 4, 42, { c: O, w: 2.2 }) + tk(X(3.1), 35, '−2.4', { z: 15, b: 800, c: O }) + tk(X(5.4), 35, '+1.6', { z: 15, b: 800, c: O }) + gnombor(40, 292, 94, [1, 2, 3, 4, 5, 6, 7], X) + [2, 4, 5, 5, 6].map(d => { n[d] = (n[d] || 0) + 1; return bul(X(d), 100 - n[d] * 17, 7, H, { w: 0 }); }).join('') + tk(22, 151, 'σ² =', { z: 15, b: 800 }) + pec(171, 146, '(−2.4)² + (−0.4)² + 0.6² + 0.6² + 1.6²', '5', 252, { z: 13, b: 800 }) + tk(84, 194, 'σ² =', { z: 16, b: 800, c: H }) + pec(122, 189, '9.2', '5', 30, { z: 15, b: 800, c: H }) + kr(146, 194, '= 1.84', { z: 16, b: 800, c: H }));
    },
    ubahData() { // m/s 228: 5, 8, 3, 4, 1
      const X = x => 72 + x * 13.6, b = (y, n, D, c, t) => kr(2, y - 6, n, { z: 15, b: 800, c }) + ln(X(0), y, 296, y, { w: 1.6 }) + D.map(d => ln(X(d), y - 4, X(d), y + 4, { w: 1.4 }) + bul(X(d), y - 11, 5, c, { w: 0 }) + tk(X(d), y + 18, d, { z: 12 })).join('') + kr(2, y + 12, t, { z: 13, b: 700, c });
      return svg(300, 164, 'Asal 1, 3, 4, 5, 8 julat 7. Tambah 5 menjadi 6, 8, 9, 10, 13 julat masih 7. Darab 2 menjadi 2, 6, 8, 10, 16 julat 14', b(28, 'Asal', [1, 3, 4, 5, 8], G, 'julat 7') + b(82, '+ 5', [6, 8, 9, 10, 13], H, 'julat 7') + b(136, '× 2', [2, 6, 8, 10, 16], M, 'julat 14'));
    },

    // ---------- T4 Bab 9 Kebarangkalian ----------
    duaPeristiwa() { // Praktis Kendiri 9.1a soalan 3
      const d = (x, y, P) => `<rect x="${x - 26}" y="${y - 26}" width="52" height="52" rx="10" fill="#fffdf8" stroke="${H}" stroke-width="2.6"/>` + P.map(([a, b]) => titik(x + a * 13, y + b * 13, 4.6, H)).join('');
      return svg(300, 122, 'Dadu dapat 5 dan syiling dapat gambar ditulis sebagai pasangan (5, G)', d(44, 40, [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]]) + tk(96, 47, '+', { z: 22, b: 800 }) + bul(146, 40, 27, O, { f: .2, w: 2.6 }) + tk(146, 48, 'G', { z: 22, b: 800, c: O }) + tk(196, 47, '=', { z: 22, b: 800 }) + kt(218, 18, 78, 44, '(5, G)', M, { z: 20 }) + tk(44, 88, 'dadu', { z: 14, b: 700, c: H }) + tk(146, 88, 'syiling', { z: 14, b: 700, c: O }) + tk(257, 88, 'kesudahan', { z: 14, b: 700, c: M }) + tk(150, 116, 'A = angka, G = gambar', { z: 13 }));
    },
    ruangJadual() {
      const X = i => 50 + i * 41, s = ['A', 'G'].map((h, j) => tk(22, 62 + j * 38, h, { z: 18, b: 800, c: O }) + [1, 2, 3, 4, 5, 6].map(n => { const k = h === 'A' && n % 2 === 0; return `<rect x="${X(n - 1) - 3}" y="${38 + j * 38}" width="38" height="34" rx="5" fill="${H}" fill-opacity="${k ? .9 : .07}" stroke="${H}" stroke-width="1.4"/>` + tk(X(n - 1) + 16, 60 + j * 38, `${n}, ${h}`, { z: 13, b: 800, c: k ? '#fff' : G }); }).join('')).join('');
      return svg(300, 146, 'Jadual ruang sampel dadu dan syiling: 12 kesudahan. Tiga kesudahan ialah nombor genap dan angka', [1, 2, 3, 4, 5, 6].map(n => tk(X(n - 1) + 16, 28, n, { z: 15, b: 800, c: H })).join('') + s + tk(150, 137, 'n(S) = 6 × 2 = 12', { z: 16, b: 800 }));
    },
    pokokSyiling() { // Contoh 1(b), m/s 245
      const c = (y, t) => tk(258, y + 5, t, { z: 15, b: 800 });
      return svg(300, 156, 'Gambar rajah pokok bagi dua syiling: (A, A), (A, G), (G, A), (G, G)', ln(12, 66, 80, 34) + ln(12, 66, 80, 98) + ln(104, 32, 170, 16) + ln(104, 32, 170, 48) + ln(104, 98, 170, 82) + ln(104, 98, 170, 114) + [[92, 39, 'A', B], [92, 104, 'G', O], [182, 21, 'A', B], [182, 53, 'G', O], [182, 87, 'A', B], [182, 119, 'G', O]].map(([x, y, t, k]) => tk(x, y, t, { z: 17, b: 800, c: k })).join('') + [16, 48, 82, 114].map(y => panah(198, y, 224, y, { h: 6, w: 1.6 })).join('') + c(16, '(A, A)') + c(48, '(A, G)') + c(82, '(G, A)') + c(114, '(G, G)') + tk(150, 149, 'S = {(A, A), (A, G), (G, A), (G, G)}', { z: 14.5, b: 800, c: H }));
    },
    skala01() {
      const X = x => 24 + x * 252;
      return svg(300, 142, 'Skala kebarangkalian dari 0 mustahil hingga 1 pasti. P(hujan) 0.45 dan P(tidak hujan) 0.55 berjumlah 1', ln(X(0), 26, X(1), 26, { w: 4, c: H }) + [[0, '0', 'mustahil'], [.5, '0.5', 'sama peluang'], [1, '1', 'pasti']].map(([v, a, b]) => titik(X(v), 26, 6.5, H) + tk(X(v), 14, a, { z: 15, b: 800 }) + tk(v ? v === 1 ? 278 : X(v) : 30, 48, b, { z: 13, b: 700 })).join('') + `<rect x="${X(0)}" y="72" width="${252 * .45}" height="32" fill="${M}" fill-opacity=".28" stroke="${M}"/><rect x="${X(.45)}" y="72" width="${252 * .55}" height="32" fill="${H}" fill-opacity=".2" stroke="${H}"/>` + tk(X(.225), 93, '0.45', { z: 16, b: 800, c: M }) + tk(X(.725), 93, '0.55', { z: 16, b: 800, c: H }) + tk(X(.225), 124, 'P(A)', { z: 15, b: 800, c: M }) + tk(X(.725), 124, 'P(A′) = 1 − 0.45', { z: 15, b: 800, c: H }));
    },
    takBersandar() { // Contoh 3, m/s 249
      return svg(300, 142, 'Peluang huruf P dari kotak F satu pertujuh, peluang nombor genap dari kotak G dua perlima. Darab menjadi dua per tiga puluh lima', kt(4, 4, 124, 70, '', O) + tk(66, 24, 'Kotak F: huruf P', { z: 13.5, b: 800, c: O }) + pec(66, 50, '1', '7', 18, { z: 14, b: 800, c: O }) + tk(150, 46, '×', { z: 22, b: 800 }) + kt(172, 4, 124, 70, '', H) + tk(234, 24, 'Kotak G: genap', { z: 13.5, b: 800, c: H }) + pec(234, 50, '2', '5', 18, { z: 14, b: 800, c: H }) + tk(102, 108, 'P(P dan genap) =', { z: 16, b: 800 }) + pec(188, 103, '2', '35', 26, { z: 16, b: 800, c: M }) + tk(150, 139, 'kotak F tidak mengubah kotak G', { z: 12.5, b: 700 }));
    },
    bersandarBeg() {
      const beg = (x, W, t) => g(`M${x + 14} 14H${x + 96}M${x + 20} 14C${x - 14} 100 ${x + 4} 104 ${x + 18} 106H${x + 92}C${x + 106} 104 ${x + 124} 100 ${x + 90} 14`, { w: 2.2 }) + W.map(([a, b, c]) => bul(x + a, b, 11, c, { f: .85, w: 0 })).join('') + tk(x + 55, 128, t, { z: 13, b: 700 });
      return svg(300, 172, 'Mula: 3 merah 2 biru. Selepas satu merah diambil tanpa pulangkan: 2 merah 2 biru', beg(8, [[30, 90, M], [55, 90, M], [80, 90, M], [42, 66, B], [68, 66, B]], 'pilihan pertama') + panah(134, 60, 166, 60, { w: 2.4 }) + beg(178, [[30, 90, M], [55, 90, M], [42, 66, B], [68, 66, B]], 'pilihan kedua') + tk(38, 158, 'P(M) =', { z: 15, b: 800, c: M }) + pec(80, 153, '3', '5', 18, { z: 15, b: 800, c: M }) + tk(212, 158, 'P(M) =', { z: 15, b: 800, c: M }) + pec(254, 153, '2', '4', 18, { z: 15, b: 800, c: M }));
    },
    ptree() { // Contoh 5, m/s 251
      const p = (x, y, a, b, c = G) => pec(x, y, a, b, 14, { z: 13, b: 800, c });
      return svg(300, 188, 'Gambar rajah pokok 8 guli hijau dan 1 guli merah tanpa pemulangan. (H, H) 7/9, (H, M) 1/9, (M, H) 1/9', ln(8, 84, 74, 48) + ln(8, 84, 74, 132) + ln(100, 44, 168, 22) + ln(100, 44, 168, 72) + ln(100, 136, 168, 136) + p(32, 48, '8', '9', H) + p(32, 128, '1', '9', M) + p(130, 18, '7', '8', H) + p(130, 80, '1', '8', M) + p(130, 118, '8', '8', H) + [[88, 50, 'H', H], [88, 142, 'M', M], [180, 27, 'H', H], [180, 77, 'M', M], [180, 142, 'H', H]].map(([x, y, t, c]) => tk(x, y, t, { z: 17, b: 800, c })).join('')
        + [[21, '7', '9', '(H, H)'], [71, '1', '9', '(H, M)'], [136, '1', '9', '(M, H)']].map(([y, a, b, n]) => kr(198, y + 6, n + ' =', { z: 14, b: 800 }) + pec(272, y + 1, a, b, 18, { z: 13, b: 800, c: H })).join('') + tk(150, 183, 'darab sepanjang cabang', { z: 14, b: 800 }));
    },
    danAtau() {
      return svg(300, 128, 'dan: darab. atau: tambah', kt(4, 4, 140, 72, ['dan', '×'], H, { z: 18, z2: 28, j: 30 }) + kt(156, 4, 140, 72, ['atau', '+'], O, { z: 18, z2: 28, j: 30 }) + tk(74, 98, 'P(A) × P(B)', { z: 14, b: 800, c: H }) + tk(74, 118, 'kedua-dua berlaku', { z: 13 }) + tk(226, 98, 'P(A) + P(B)', { z: 14, b: 800, c: O }) + tk(226, 118, 'A, B atau kedua-dua', { z: 13 }));
    },
    pilihRumus() {
      const s = (x, w, a, b, c) => kt(x, 142, w, 44, [a, b], c, { z: 12.5, j: 17, c2: G });
      return svg(300, 192, 'Jika dan: tanya adakah dipulangkan. Jika atau: tanya bolehkah serentak', kt(28, 4, 92, 34, '"dan"', H, { z: 16 }) + kt(180, 4, 92, 34, '"atau"', O, { z: 16 }) + panah(74, 40, 74, 58, { h: 7 }) + panah(226, 40, 226, 58, { h: 7 }) + kt(8, 60, 132, 34, 'Dipulangkan?', H, { z: 14 }) + kt(160, 60, 132, 34, 'Boleh serentak?', O, { z: 14 }) + [[50, 34, 'Ya', H], [98, 114, 'Tidak', H], [202, 186, 'Tidak', O], [250, 264, 'Ya', O]].map(([a, b, t, c]) => panah(a, 96, b, 138, { h: 7, c }) + tk((a + b) / 2 + (a > b ? -17 : 24) + (t === 'Tidak' && a > b ? -4 : 0), 121, t, { z: 13, b: 800, c })).join('') + s(2, 68, 'P(A)', '× P(B)', H) + s(76, 70, 'ubah nilai', 'kedua', H) + s(152, 66, 'P(A)', '+ P(B)', O) + s(224, 74, 'tolak', 'P(A ∩ B)', O));
    },
    jumlahSatu() { // Contoh 10, m/s 259-260
      const X = x => 8 + x * 284 / 35, S = [[0, 15, 'kedua-dua', '15', H], [15, 10, 'Z sahaja', '10', O], [25, 6, 'M', '6', B], [31, 4, '', '4', M]];
      return svg(300, 186, 'Bar berjumlah 35 per 35: kedua-dua 15, Zalifah sahaja 10, Maran sahaja 6, tiada 4. Zalifah atau Maran 31 per 35', S.map(([a, w, t, n, c]) => `<rect x="${r1(X(a))}" y="56" width="${r1(w * 284 / 35)}" height="58" fill="${c}" fill-opacity=".2" stroke="${c}"/>` + pec(X(a + w / 2), 78, n, '35', 20, { z: 13, b: 800, c }) + (t ? tk(X(a + w / 2), 109, t, { z: 12, b: 700 }) : '')).join('') + g(`M${X(0)} 50v-6H${r1(X(31))}v6`, { c: H, w: 2 }) + tk(120, 25, 'Z atau M =', { z: 14, b: 800, c: H }) + pec(176, 20, '31', '35', 22, { z: 14, b: 800, c: H }) + panah(X(33), 136, X(33), 118, { c: M, h: 7 }) + tk(256, 164, 'tiada langsung =', { z: 14, b: 800, c: M, a: 'end' }) + pec(275, 159, '4', '35', 22, { z: 14, b: 800, c: M }) + kr(8, 164, 'jumlah = 1', { z: 14, b: 800 }));
    },

    // ---------- T4 Bab 10 Pengurusan kewangan ----------
    limaLangkah() {
      const P = [[150, 24], [243, 78], [210, 158], [90, 158], [57, 78]], T = ['Matlamat', 'Kedudukan', 'Pelan', 'Laksana', 'Semak'], C = [M, O, H, B, '#6a3d9a'];
      return svg(300, 186, 'Kitaran 5 langkah: matlamat, kedudukan, pelan, laksana, semak, kemudian ulang', [[204, 36, 226, 56], [248, 100, 230, 136], [156, 160, 146, 160], [72, 136, 54, 100], [74, 56, 96, 36]].map(a => panah(...a, { h: 8, w: 2.2 })).join('') + P.map(([x, y], i) => kt(x - 53, y - 19, 106, 38, `${i + 1}. ${T[i]}`, C[i], { z: 14, f: .16 })).join('') + tk(150, 112, 'ulang sampai', { z: 13, b: 700 }) + tk(150, 129, 'tercapai', { z: 13, b: 700 }));
    },
    jangkaMasa() {
      const X = x => 22 + x * 38;
      return svg(300, 146, 'Jangka pendek kurang daripada 1 tahun. Jangka panjang lebih daripada 5 tahun', `<rect x="${X(0)}" y="46" width="38" height="18" fill="${H}" fill-opacity=".8" stroke="none"/><rect x="${X(5)}" y="46" width="${292 - X(5)}" height="18" fill="${O}" fill-opacity=".8" stroke="none"/>` + panah(X(0), 64, 294, 64, { h: 8 }) + [0, 1, 2, 3, 4, 5, 6].map(i => ln(X(i), 60, X(i), 69, { w: 1.6 }) + tk(X(i), 84, i, { z: 13 })).join('') + tk(282, 84, 'tahun', { z: 12.5, a: 'middle' }) + kr(4, 16, 'Jangka pendek', { z: 14, b: 800, c: H }) + kr(4, 33, 'kurang 1 tahun', { z: 13, b: 700, c: H }) + tk(296, 16, 'Jangka panjang', { z: 14, b: 800, c: O, a: 'end' }) + tk(296, 33, 'lebih 5 tahun', { z: 13, b: 700, c: O, a: 'end' }) + kr(4, 112, 'telefon,', { z: 13, b: 700, c: H }) + kr(4, 129, 'komputer riba', { z: 13, b: 700, c: H }) + tk(296, 112, 'persaraan,', { z: 13, b: 700, c: O, a: 'end' }) + tk(296, 129, 'pendidikan anak', { z: 13, b: 700, c: O, a: 'end' }));
    },
    smartKad() {
      const D = [['S', 'Khusus', 'sambut Hari Keluarga', M], ['M', 'Boleh diukur', 'belanja RM1 500', O], ['A', 'Boleh dicapai', 'simpan RM250 sebulan', H], ['R', 'Realistik', 'pendapatan RM2 500', B], ['T', 'Tempoh masa', '6 bulan', '#6a3d9a']];
      return svg(300, 182, 'Contoh SMART: sambut Hari Keluarga, belanja RM1 500, simpan RM250 sebulan, pendapatan RM2 500, dalam 6 bulan', D.map(([a, b, c, k], i) => { const y = 4 + i * 35; return `<rect x="4" y="${y}" width="30" height="30" rx="7" fill="${k}" stroke="none"/>` + tk(19, y + 21, a, { z: 17, b: 800, c: '#fff' }) + kr(42, y + 20, b, { z: 13.5, b: 800, c: k }) + kr(142, y + 20, c, { z: 13.5, b: 600 }); }).join(''));
    },
    duitMasuk() {
      return svg(300, 126, 'Pendapatan aktif seperti gaji, elaun, komisen perlu bekerja. Pendapatan pasif seperti sewa, dividen, faedah tidak perlu bekerja setiap hari', kt(4, 4, 140, 84, ['Aktif', 'gaji, elaun,', 'komisen'], H, { z: 17, z2: 13.5, b2: 600, c2: G, j: 21 }) + kt(156, 4, 140, 84, ['Pasif', 'sewa diterima,', 'faedah, dividen'], O, { z: 17, z2: 13.5, b2: 600, c2: G, j: 21 }) + tk(74, 112, 'pendapatan utama', { z: 14, b: 800, c: H }) + tk(226, 112, 'bukan daripada gaji', { z: 13, b: 800, c: O }));
    },
    duitKeluar() {
      const b = (x, H2, c) => H2.map((h, i) => `<rect x="${x + i * 38}" y="${70 - h}" width="28" height="${h}" rx="3" fill="${c}" fill-opacity=".75" stroke="none"/>`).join('') + ln(x - 8, 70, x + 112, 70, { w: 1.6 });
      return svg(300, 146, 'Perbelanjaan tetap sama setiap bulan. Perbelanjaan tidak tetap berubah setiap bulan', b(20, [34, 34, 34], M) + b(172, [22, 42, 30], B) + tk(72, 16, 'Tetap', { z: 16, b: 800, c: M }) + tk(224, 16, 'Tidak tetap', { z: 16, b: 800, c: B }) + [20, 172].map(x => ['Jan', 'Feb', 'Mac'].map((b, i) => tk(x + 14 + i * 38, 87, b, { z: 12.5 })).join('')).join('') + tk(72, 112, 'sama setiap bulan', { z: 13, b: 700, c: M }) + tk(224, 112, 'berubah-ubah', { z: 13, b: 700, c: B }) + tk(72, 132, 'sewa, ansuran', { z: 13 }) + tk(224, 132, 'petrol, bil elektrik', { z: 13 }));
    },
    aliranBar() { // Contoh 2(a), m/s 276
      const X = v => 8 + v * 284 / 4000, S = [[0, 1350, 'tetap', '1 350', M], [1350, 650, '', '650', B], [2000, 2000, 'lebihan', '2 000', H]];
      return svg(300, 166, 'Pendapatan RM4 000. Tolak perbelanjaan tetap 1 350 dan tidak tetap 650, baki lebihan RM2 000', `<rect x="8" y="22" width="${r1(X(3000) - 8)}" height="28" fill="${H}" fill-opacity=".18" stroke="${H}"/><rect x="${r1(X(3000))}" y="22" width="${r1(292 - X(3000))}" height="28" fill="${O}" fill-opacity=".2" stroke="${O}"/>` + tk(X(1500), 41, 'aktif RM3 000', { z: 14, b: 800, c: H }) + tk(X(3500), 41, 'pasif 1 000', { z: 12, b: 800, c: O }) + kr(8, 15, 'Pendapatan RM4 000', { z: 13, b: 800, c: H }) + kr(8, 72, 'Perbelanjaan', { z: 13, b: 800, c: M }) + S.map(([a, w, t, n, c]) => `<rect x="${r1(X(a))}" y="78" width="${r1(w * 284 / 4000)}" height="38" fill="${c}" fill-opacity="${c === H ? .3 : .2}" stroke="${c}"/>` + tk(X(a + w / 2), 95, n, { z: 14, b: 800, c }) + tk(X(a + w / 2), 110, t, { z: 12 })).join('') + ln(X(1675), 104, X(1675), 122, { c: B, w: 1.6 }) + tk(X(1675), 136, 'tidak tetap', { z: 13, b: 700, c: B }) + tk(150, 160, 'Aliran tunai = +RM2 000 (positif)', { z: 14, b: 800, c: H }));
    },
    tanggaSimpan() { // Contoh 1, m/s 273
      const X = i => 40 + i * 35, Y = i => 122 - i * 16.4; let d = `M${X(0)} ${Y(0)}`; for (let i = 1; i <= 6; i++) d += `V${r1(Y(i))}H${r1(X(i))}`;
      return svg(300, 188, 'Simpan RM250 setiap bulan, selepas 6 bulan cukup RM1 500', g(d + `V${Y(0)}Z`, { f: H, fo: .2, c: H, w: 2 }) + panah(40, 122, 296, 122, { h: 7 }) + [1, 2, 3, 4, 5, 6].map(i => tk(X(i) - 17, 139, i, { z: 13 })).join('') + tk(280, 139, 'bulan', { z: 12.5 }) + kr(46, 44, '+ RM250', { z: 14, b: 800, c: O }) + kr(46, 60, 'setiap bulan', { z: 13, b: 700, c: O }) + tk(X(5) - 10, 18, 'RM1 500', { z: 16, b: 800, c: M, a: 'end' }) + panah(X(5) - 6, 13, X(5) + 4, 20, { c: M, h: 7 }) + pec(116, 165, 'RM1 500', '6', 64, { z: 14, b: 800 }) + kr(156, 170, '= RM250', { z: 15, b: 800 }));
    },

    // ---------- T5 Bab 1 Ubahan ----------
    tercantum() { // y = xz
      const k = (x, a, b, y, c) => `<rect x="${x}" y="${82 - b * 19}" width="${a * 19}" height="${b * 19}" fill="${c}" fill-opacity=".22" stroke="${c}"/>` + Array.from({ length: a - 1 }, (_, i) => ln(x + (i + 1) * 19, 82 - b * 19, x + (i + 1) * 19, 82, { c, w: 1 })).join('') + Array.from({ length: b - 1 }, (_, i) => ln(x, 82 - (i + 1) * 19, x + a * 19, 82 - (i + 1) * 19, { c, w: 1 })).join('') + tk(x + a * 9.5, 100, `${a} × ${b}`, { z: 14, b: 700 }) + tk(x + a * 9.5, 120, y, { z: 15, b: 800, c });
      return svg(300, 152, 'Luas y = xz. Apabila x dua kali, y dua kali. Apabila x dan z kedua-duanya dua kali, y empat kali', k(18, 2, 2, 'y = 4', H) + k(98, 4, 2, 'y = 8', O) + k(208, 4, 4, 'y = 16', M) + panah(62, 63, 90, 63, { h: 7 }) + panah(180, 63, 202, 63, { h: 7 }) + tk(150, 146, 'y = xz: x dua kali DAN z dua kali → y 4 kali', { z: 12.5, b: 700 }));
    },
    tigaTG() {
      const b = (x, y, n, s, c) => kt(x, y, 134, 40, [`${n}`, s], c, { z: 14, z2: 13, j: 16, b2: 600, c2: G });
      return svg(300, 186, '3T: tentukan pemboleh ubah, tulis hubungan dengan simbol berkadar, tulis persamaan. 3G: ganti nilai dapat k, ganti k dapat rumus, ganti nilai baharu dapat jawapan', tk(71, 16, '3T', { z: 18, b: 800, c: H }) + tk(229, 16, '3G', { z: 18, b: 800, c: M }) + b(4, 24, '① Tentukan', 'x, y, z', H) + b(4, 80, '② Tulis', 'y ∝ x', H) + b(4, 136, '③ Tulis', 'y = kx', H) + b(162, 24, '④ Ganti nilai', 'dapat k', M) + b(162, 80, '⑤ Ganti k', 'dapat rumus', M) + b(162, 136, '⑥ Ganti baharu', 'dapat jawapan', M) + [71, 229].map(x => panah(x, 65, x, 79, { h: 6 }) + panah(x, 121, x, 135, { h: 6 })).join('') + g('M139 156H150V44H157', { w: 2 }) + panah(152, 44, 161, 44, { h: 6 }));
    },
    contohSongsang() { // Contoh 16, m/s 21: xt = 360
      const b = (x, w, h, a, c) => `<rect x="${x}" y="${98 - h * .45}" width="${w}" height="${h * .45}" fill="${c}" fill-opacity=".25" stroke="${c}"/>` + tk(x + w / 2, 98 - h * .225 + 5, h, { z: 15, b: 800, c }) + tk(x + w / 2, 116, a, { z: 13, b: 700 });
      return svg(300, 146, '2 pekerja 180 minit, 3 pekerja 120 minit, 4 pekerja 90 minit. Hasil darab sentiasa 360', b(8, 58, 180, '2 orang', M) + b(80, 87, 120, '3 orang', O) + b(180, 116, 90, '4 orang', H) + kr(74, 26, 'masa dalam minit', { z: 13, b: 700 }) + tk(150, 140, '2 × 180 = 3 × 120 = 4 × 90 = 360', { z: 15, b: 800 }));
    },
    kataSoalan() {
      const k = (x, a, b, c, isi) => `<rect x="${x}" y="4" width="140" height="118" rx="9" fill="${c}" fill-opacity=".1" stroke="${c}"/>` + tk(x + 70, 26, a, { z: 14, b: 800, c }) + isi + tk(x + 70, 110, b, { z: 13, b: 700 });
      return svg(300, 128, 'Tulis hubungan: p berkadaran dengan m per l, tanpa k. Tulis persamaan: p = 10m per l, dengan nilai k', k(4, '"Tulis hubungan"', 'guna ∝, tanpa k', H, tk(58, 71, 'p ∝', { z: 20, b: 800 }) + pec(98, 65, 'm', 'l', 24, { z: 18, b: 800 })) + k(156, '"Tulis persamaan"', 'guna =, ada nilai k', M, tk(206, 71, 'p =', { z: 20, b: 800 }) + pec(248, 65, `<tspan fill="${M}">10</tspan>m`, 'l', 42, { z: 18, b: 800 })));
    },

    // ---------- T5 Bab 2 Matriks ----------
    jadualMatriks() { // m/s 36
      return svg(300, 206, 'Jadual jualan kipas berdiri, siling dan dinding di kedai dan dalam talian ditulis sebagai matriks 2 kali 3', jadual(4, 4, [92, 68, 60, 68], 30, [['', 'Berdiri', 'Siling', 'Dinding'], ['Di kedai', ['16', H], ['18', H], ['11', H]], ['Dalam talian', ['5', H], ['10', H], ['4', H]]], { z: 13 }) + panah(150, 100, 150, 122, { w: 2.4 }) + mat(76, 130, [[16, 18, 11], [5, 10, 4]], { c: H, z: 21, l: 45, t: 34 }));
    },
    matriksSama() { // Contoh 5, m/s 41
      return svg(300, 122, 'Matriks x, 7, 0, 5 − 3z sama dengan matriks 5, y + 1, 0, 2z. Jadi x = 5, y = 6 dan z = 1', mat(4, 10, [[['x', M], ['7', O]], [0, ['5 − 3z', H]]], { z: 17, l: 58, t: 36 }) + tk(150, 53, '=', { z: 22, b: 800 }) + mat(166, 10, [[['5', M], ['y + 1', O]], [0, ['2z', H]]], { z: 17, l: 58, t: 36 }) + tk(150, 114, `<tspan fill="${M}">x = 5</tspan>,  <tspan fill="${O}">y = 6</tspan>,  <tspan fill="${H}">z = 1</tspan>`, { z: 16, b: 800 }));
    },
    matriksTambah() { // m/s 42
      const m = (x, y, A) => mat(x, y, A, { z: 17, l: 34, t: 28 });
      return svg(300, 180, 'Tambah unsur sepadan: 16 tambah 20 ialah 36, 18 tambah 15 ialah 33, 11 tambah 9 ialah 20, 5 tambah 7 ialah 12, 10 tambah 12 ialah 22, 4 tambah 5 ialah 9', tk(66, 14, 'Mac', { z: 13, b: 700 }) + tk(228, 14, 'April', { z: 13, b: 700 }) + m(8, 22, [[[16, M], 18, 11], [5, 10, 4]]) + tk(147, 56, '+', { z: 20, b: 800 }) + m(170, 22, [[[20, M], 15, 9], [7, 12, 5]]) + tk(74, 124, '=', { z: 20, b: 800 }) + m(92, 90, [[[36, M], 33, 20], [12, 22, 9]]) + tk(150, 172, `<tspan fill="${M}">16 + 20 = 36</tspan>, unsur di tempat yang sama`, { z: 13, b: 700 }));
    },
    matriksSkalar() { // Contoh 11(a), m/s 46
      return svg(300, 126, '3 darab matriks −5, 4, 2, 1 sama dengan −15, 12, 6, 3', tk(18, 58, '3', { z: 26, b: 800, c: M }) + mat(34, 14, [['−5', 4], [2, 1]], { z: 19, l: 38, t: 36 }) + tk(144, 58, '=', { z: 22, b: 800 }) + mat(164, 14, [[['−15', M], ['12', M]], [['6', M], ['3', M]]], { z: 19, l: 46, t: 36 }) + tk(150, 118, '3(−5) = −15,  3(4) = 12,  3(2) = 6,  3(1) = 3', { z: 12.5, b: 700 }));
    },
    matriksI() {
      const m = (x, A, c) => mat(x, 20, A, { z: 18, l: 28, t: 30, c });
      return svg(300, 118, 'Matriks A darab matriks identiti I sama dengan A', tk(43, 14, 'A', { z: 15, b: 800, c: H }) + m(4, [[2, '−1'], [4, 3]], H) + tk(142, 14, 'I', { z: 15, b: 800, c: M }) + m(103, [[[1, M], [0, K]], [[0, K], [1, M]]]) + tk(192, 57, '=', { z: 20, b: 800 }) + tk(249, 14, 'A', { z: 15, b: 800, c: H }) + m(210, [[2, '−1'], [4, 3]], H) + tk(150, 110, 'macam a × 1 = a, nilai tidak berubah', { z: 13, b: 700 }));
    },
    kaedahMatriks() {
      const m = (x, y, A, o = {}) => mat(x, y, A, { z: 15, l: 23, t: 22, ...o });
      return svg(300, 204, 'Persamaan 2x + y = 32 dan 5x + 3y = 88 ditulis dalam bentuk matriks, kemudian darab dengan matriks songsang', tk(14, 28, '①', { z: 16, b: 800, c: M }) + kr(40, 20, '2x + y = 32', { z: 16, b: 800 }) + kr(40, 42, '5x + 3y = 88', { z: 16, b: 800 }) + tk(14, 90, '②', { z: 16, b: 800, c: M }) + m(34, 60, [[2, 1], [5, 3]]) + m(100, 60, [['x'], ['y']], { l: 20 }) + tk(150, 90, '=', { z: 17, b: 800 }) + m(164, 60, [[32], [88]], { l: 28 }) + tk(14, 150, '③', { z: 16, b: 800, c: M }) + m(34, 120, [['x'], ['y']], { l: 20 }) + tk(84, 150, '=', { z: 17, b: 800 }) + pec(102, 145, '1', '1', 14, { z: 15, b: 800, c: H }) + m(116, 120, [[3, '−1'], ['−5', 2]], { c: H, l: 27 }) + m(192, 120, [[32], [88]], { l: 28 }) + tk(247, 150, '=', { z: 17, b: 800 }) + m(256, 120, [[[8, M]], [[16, M]]], { l: 24 }) + tk(150, 197, 'x = 8, y = 16', { z: 16, b: 800, c: M }));
    },

    // ---------- T5 Bab 3 Insurans ----------
    istilahIns() {
      const D = [['Polisi', 'kontrak insurans', B], ['Premium', 'kita bayar, contoh RM100', M], ['Nilai muka', 'jumlah perlindungan', O], ['Tuntutan', 'kita minta bayaran', '#6a3d9a'], ['Pampasan', 'kita terima bayaran', H]];
      return svg(300, 172, 'Istilah insurans dan maksud mudahnya', D.map(([a, b, c], i) => { const y = 4 + i * 34; return kt(4, y, 98, 28, a, c, { z: 14, r: 7, f: .16 }) + panah(106, y + 14, 124, y + 14, { h: 6, c }) + kr(130, y + 19, b, { z: 13, b: 700 }); }).join(''));
    },
    jenisIns() {
      return svg(300, 178, 'Insurans terbahagi kepada insurans hayat dan insurans am', kt(92, 4, 116, 32, 'Insurans', G, { z: 16 }) + g('M150 36V48M70 60V48H230V60', { w: 2 }) + kt(6, 60, 128, 34, 'Hayat', M, { z: 16 }) + kt(166, 60, 128, 34, 'Am', H, { z: 16 }) + ['kematian', 'hilang upaya', 'penyakit kritikal'].map((s, i) => tk(70, 114 + i * 18, s, { z: 13 })).join('') + ['motor, kebakaran', 'perubatan, perjalanan', 'kemalangan diri'].map((s, i) => tk(230, 114 + i * 18, s, { z: 13 })).join('') + tk(70, 170, 'lindungi nyawa', { z: 12.5, b: 800, c: M }) + tk(230, 170, 'lindungi harta, diri', { z: 12.5, b: 800, c: H }));
    },
    premiumHayat() {
      let s = ''; for (let i = 0; i < 5; i++) s += `<rect x="${8 + i * 40}" y="50" width="37" height="26" rx="4" fill="${H}" fill-opacity=".18" stroke="${H}" stroke-width="1.6"/>` + tk(26.5 + i * 40, 68, '1 000', { z: 12, b: 800, c: H });
      return svg(300, 150, 'RM100 000 dibahagi kepada 100 unit RM1 000. Setiap unit RM2.49, jadi premium RM249 setahun', kt(8, 4, 284, 32, 'Nilai muka RM100 000', H, { z: 15 }) + s + tk(228, 69, '…', { z: 20, b: 800, c: H }) + kr(246, 60, '100', { z: 15, b: 800 }) + kr(246, 76, 'unit', { z: 13, b: 700 }) + tk(150, 104, 'setiap unit RM1 000 bayar RM2.49', { z: 14, b: 700, c: O }) + tk(150, 138, '100 × 2.49 = RM249 setahun', { z: 17, b: 800, c: M }));
    },
    polisiMotor() {
      const N2 = ['Akta', 'Pihak ketiga', '+ api, curi', 'Komprehensif'], R2 = [['Cedera/mati', 'pihak ketiga'], ['Harta', 'pihak ketiga'], ['Kereta sendiri:', 'api, curi'], ['Kereta sendiri:', 'kemalangan']];
      const X = [118, 166, 214, 264]; let s = '';
      R2.forEach((r, j) => { const y = 34 + j * 36; s += kr(2, y + 14, r[0], { z: 12.5, b: 700 }) + kr(2, y + 29, r[1], { z: 12.5 }); X.forEach((x, i) => { const ya = i >= (j === 0 ? 0 : j); s += `<rect x="${x - 22}" y="${y + 2}" width="${i === 3 ? 48 : 44}" height="31" rx="5" fill="${ya ? H : '#b9a99d'}" fill-opacity="${ya ? .22 : .12}" stroke="${ya ? H : '#c9b8aa'}" stroke-width="1.3"/>` + tk(x + (i === 3 ? 2 : 0), y + 23, ya ? '✓' : '✗', { z: 16, b: 800, c: ya ? H : K }); }); });
      return svg(300, 216, 'Akta: kecederaan dan kematian pihak ketiga sahaja. Pihak ketiga: tambah harta pihak ketiga. Pihak ketiga, kebakaran dan kecurian: tambah kereta sendiri akibat api dan curi. Komprehensif: semua', ['A', 'B', 'C', 'D'].map((h, i) => tk(X[i] + (i === 3 ? 2 : 0), 24, h, { z: 16, b: 800, c: [K, O, B, M][i] })).join('') + s + tk(150, 194, 'A Akta, B Pihak ketiga, D Komprehensif', { z: 12.5, b: 700 }) + tk(150, 208, 'C Pihak ketiga, kebakaran dan kecurian', { z: 12.5, b: 700 }));
    },
    premiumMotor() { // Contoh 3, m/s 83: 1 600 cc, RM60 000, NCD 25%
      const b = (y, a, v, c, o = {}) => kr(8, y + 18, a, { z: 13, b: o.t ? 800 : 700, c: o.t ? c : G }) + tk(292, y + 18, v, { z: 15, b: 800, c, a: 'end' });
      return svg(300, 172, 'RM1 000 pertama RM305.50, baki 59 kali RM26 ialah RM1 534, premium asas RM1 839.50, tolak NCD 25% RM459.88, premium kasar RM1 379.62', b(2, 'RM1 000 pertama', '305.50', O) + b(28, 'Baki 59 × RM26', '+ 1 534.00', O) + ln(8, 54, 292, 54, { w: 1.6 }) + `<rect x="2" y="58" width="296" height="28" rx="6" fill="${H}" fill-opacity=".14" stroke="none"/>` + b(59, 'Premium asas', '1 839.50', H, { t: 1 }) + b(90, 'NCD 25% × 1 839.50', '− 459.88', B) + ln(8, 116, 292, 116, { w: 1.6 }) + `<rect x="2" y="120" width="296" height="28" rx="6" fill="${M}" fill-opacity=".16" stroke="none"/>` + b(121, 'Premium kasar', 'RM1 379.62', M, { t: 1 }) + tk(150, 166, 'Semenanjung, 1 600 cc, insurans RM60 000', { z: 12.5 }));
    },

    // ---------- T5 Bab 4 Percukaian ----------
    jenisCukai() {
      const D = [['pendapatan', 4, M], ['jalan', 30, O], ['pintu', 56, H], ['tanah', 82, B], ['jualan, servis', 108, '#6a3d9a']];
      return svg(300, 144, 'Lima jenis cukai dikumpul oleh kerajaan untuk jalan raya, sekolah dan hospital', D.map(([a, y, c]) => kt(4, y, 98, 23, a, c, { z: 13, r: 6, f: .16 }) + g(`M103 ${y + 11.5}L122 68`, { c, w: 1.6 })).join('') + kt(122, 48, 76, 42, 'Kerajaan', G, { z: 14 }) + ['jalan raya', 'sekolah', 'hospital'].map((s, i) => panah(200, 69, 219, 35 + i * 36, { h: 6 }) + kr(223, 40 + i * 36, s, { z: 13, b: 800, c: H })).join('') + '');
    },
    rebatZakat() {
      const b = (y, w, t, v, c, f = .22) => `<rect x="92" y="${y}" width="${w}" height="28" rx="4" fill="${c}" fill-opacity="${f}" stroke="${c}"/>` + kr(4, y + 19, t, { z: 13.5, b: 800, c }) + tk(92 + (o => o)(w === 200 && f < .1 ? 90 : w / 2), y + 19, v, { z: 15, b: 800, c });
      return svg(300, 158, 'Cukai RM1 602.48 tolak zakat RM280 menjadi RM1 322.48. Rebat RM400 hanya jika PB tidak melebihi RM35 000', b(6, 200, 'Cukai', 'RM1 602.48', G) + b(42, 200, 'Zakat', '− RM280', O, .06) + `<rect x="272" y="42" width="20" height="28" fill="${O}" fill-opacity=".6" stroke="none"/>` + b(78, 180, 'Bayar', 'RM1 322.48', M) + tk(150, 130, 'Rebat RM400 hanya jika PB ≤ RM35 000', { z: 13.5, b: 800, c: H }) + tk(150, 150, 'PB = pendapatan bercukai', { z: 13 }));
    },
    pcbBanding() { // Latih Kendiri 4.1d soalan 2; Contoh 4, m/s 108
      const k = (x, h1, a, h2, p, tj, t, c, u) => `<rect x="${x}" y="${104 - h1}" width="56" height="${h1}" fill="${G}" fill-opacity=".16" stroke="${G}"/><rect x="${x + 64}" y="${104 - h2}" width="56" height="${h2}" fill="${c}" fill-opacity=".28" stroke="${c}"/>` + ln(x - 6, 104, x + 126, 104, { w: 1.8 }) + tk(x + 28, 97, a, { z: 12.5, b: 800 }) + tk(x + 92, 97, p, { z: 12.5, b: 800, c }) + tk(x + 28, 120, 'cukai', { z: 13 }) + tk(x + 92, 120, 'PCB', { z: 13 }) + tk(x + 60, 142, t, { z: 14, b: 800, c }) + tk(x + 60, 160, u, { z: 13, b: 700 }) + tk(x + 60, 18, tj, { z: 14, b: 800, c });
      return svg(300, 166, 'Cukai RM8 389.50 dan PCB RM16 800, lebihan dipulangkan RM8 410.50. Cukai RM2 419.50 dan PCB RM2 160, bayar lagi RM259.50', k(12, 34, '8 389.50', 68, '16 800', 'PCB lebih', 'dipulangkan', H, 'RM8 410.50') + k(168, 48, '2 419.50', 43, '2 160', 'PCB kurang', 'bayar lagi', M, 'RM259.50'));
    },
    taksiran() {
      const o = (x, y, t, c) => bul(x, y, 9, c, { f: .3 }) + g(`M${x - 15} ${y + 30}C${x - 15} ${y + 8} ${x + 15} ${y + 8} ${x + 15} ${y + 30}Z`, { c, f: c, fo: .3 }) + tk(x, y + 46, t, { z: 13, b: 700 });
      return svg(300, 168, 'Taksiran berasingan: suami dan isteri setiap seorang ada cukai sendiri. Taksiran bersama: pendapatan digabung, satu cukai sahaja', tk(72, 16, 'Berasingan', { z: 16, b: 800, c: H }) + o(40, 36, 'suami', H) + o(104, 36, 'isteri', O) + panah(40, 88, 40, 106, { h: 6 }) + panah(104, 88, 104, 106, { h: 6 }) + kt(8, 108, 60, 30, 'cukai 1', H, { z: 13 }) + kt(74, 108, 60, 30, 'cukai 2', O, { z: 13 }) + tk(72, 160, '2 pengiraan', { z: 13, b: 700 }) + ln(150, 6, 150, 160, { p: '4 5', w: 1.3 }) + tk(228, 16, 'Bersama', { z: 16, b: 800, c: M }) + o(196, 36, 'suami', M) + o(260, 36, 'isteri', M) + tk(228, 60, '+', { z: 20, b: 800 }) + panah(196, 88, 218, 106, { h: 6 }) + panah(260, 88, 238, 106, { h: 6 }) + kt(176, 108, 104, 30, 'satu cukai', M, { z: 14 }) + tk(228, 160, '1 pengiraan', { z: 13, b: 700 }));
    },
    cukaiPintu() {
      return svg(300, 144, 'Sewa RM1 500 darab 12 ialah RM18 000. 5% daripadanya RM900 setahun, iaitu RM450 setiap setengah tahun', kt(2, 6, 80, 48, ['RM1 500', 'sebulan'], O, { z: 15, z2: 12, b2: 600, c2: G }) + panah(84, 32, 108, 32, { h: 6 }) + tk(96, 24, '× 12', { z: 12, b: 800 }) + kt(110, 6, 84, 48, ['RM18 000', 'nilai tahunan'], H, { z: 15, z2: 12, b2: 600, c2: G }) + panah(196, 32, 220, 32, { h: 6 }) + tk(208, 24, '5%', { z: 12, b: 800 }) + kt(222, 6, 76, 48, ['RM900', 'setahun'], M, { z: 15, z2: 12, b2: 600, c2: G }) + `<rect x="14" y="80" width="272" height="26" rx="5" fill="${M}" fill-opacity=".14" stroke="${M}"/>` + ln(150, 80, 150, 106, { c: M }) + tk(82, 98, 'RM450', { z: 15, b: 800, c: M }) + tk(218, 98, 'RM450', { z: 15, b: 800, c: M }) + tk(82, 124, 'setengah tahun 1', { z: 13 }) + tk(218, 124, 'setengah tahun 2', { z: 13 }) + tk(150, 141, 'RM900 dibahagi dua', { z: 12.5, b: 700 }));
    },
    cukaiTanah() { // Contoh 9, m/s 112: 130 m²
      let d = ''; for (let i = 1; i < 13; i++) d += `M${r1(20 + i * 12)} 10v90`; for (let i = 1; i < 10; i++) d += `M20 ${10 + i * 9}h156`;
      return svg(300, 146, 'Tanah seluas 130 meter persegi. Setiap meter persegi RM0.43, jumlah RM55.90', `<rect x="20" y="10" width="156" height="90" fill="${H}" fill-opacity=".14" stroke="${H}" stroke-width="2.4"/>` + g(d, { c: H, w: .6 }) + `<rect x="20" y="10" width="12" height="9" fill="${M}" stroke="${M}" stroke-width="1"/>` + kr(190, 24, 'satu petak', { z: 13, b: 700, c: M }) + kr(190, 41, '1 m² = RM0.43', { z: 13, b: 800, c: M }) + kr(190, 78, '130 petak', { z: 14, b: 800, c: H }) + tk(150, 136, '0.43 × 130 = RM55.90', { z: 18, b: 800 }));
    },
    cukaiJalan() { // Contoh 7, m/s 111: 1 997 cc
      return svg(300, 152, 'Kadar asas RM280 hingga 1 800 cc. Lebihan 197 cc darab RM0.50 ialah RM98.50. Jumlah RM378.50', `<rect x="8" y="34" width="184" height="40" fill="${H}" fill-opacity=".2" stroke="${H}"/><rect x="192" y="34" width="98" height="40" fill="${M}" fill-opacity=".28" stroke="${M}"/>` + tk(100, 60, 'kadar asas RM280', { z: 15, b: 800, c: H }) + tk(241, 60, '+ RM98.50', { z: 15, b: 800, c: M }) + tk(192, 92, '1 800 cc', { z: 13, b: 700 }) + tk(274, 92, '1 997', { z: 13, b: 700 }) + tk(241, 24, 'lebihan 197 cc', { z: 13, b: 700, c: M }) + tk(214, 114, '197 × RM0.50 = RM98.50', { z: 13, b: 800, c: M }) + tk(150, 143, 'RM280 + RM98.50 = RM378.50', { z: 16, b: 800 }));
    },
    cukaiJualan() {
      return svg(300, 122, 'Harga makanan RM20 tambah cukai perkhidmatan 6% RM1.20 sama dengan RM21.20', `<rect x="8" y="10" width="232" height="40" rx="4" fill="${H}" fill-opacity=".2" stroke="${H}"/><rect x="240" y="10" width="52" height="40" rx="4" fill="${M}" fill-opacity=".3" stroke="${M}"/>` + tk(124, 36, 'harga makanan RM20', { z: 16, b: 800, c: H }) + tk(266, 36, '+1.20', { z: 15, b: 800, c: M }) + tk(266, 66, 'cukai 6%', { z: 12.5, b: 800, c: M }) + g('M8 74v8H292v-8', { w: 1.8 }) + tk(150, 106, 'jumlah bil RM21.20', { z: 17, b: 800 }));
    },

    // ---------- T5 Bab 5 Transformasi ----------
    huraianPembesaran() { // pusat dan faktor skala Contoh 8(a), m/s 139
      const X = x => 69 + x * 16.4, Y = y => 132 - y * 17, a = [[0, 1], [4, 1], [1, 3]], b = a.map(([x, y]) => [-2 + 1.5 * (x + 2), -1 + 1.5 * (y + 1)]), q = P => P.map(([x, y]) => [X(x), Y(y)]);
      let d = ''; for (let i = -3; i <= 8; i++) d += `M${X(i)} ${Y(-2)}V${Y(6.6)}`; for (let i = -2; i <= 6; i++) d += `M${X(-3.4)} ${Y(i)}H${X(8)}`;
      return svg(300, 198, 'Pembesaran pada pusat P(−2, −1) dengan faktor skala 3 per 2. Imej satu setengah kali lebih jauh dari P', g(d, { c: '#dccfc5', w: 1 }) + panah(X(-3.4), Y(0), X(8.4), Y(0), { h: 6 }) + panah(X(0), Y(-2.2), X(0), Y(7), { h: 6 }) + b.map(p => ln(X(-2), Y(-1), X(p[0]), Y(p[1]), { p: '4 5', w: 1.3 })).join('') + poli(q(b), { f: M, fo: .22, c: M, w: 2.4 }) + poli(q(a), { f: H, fo: .4, c: H, w: 2.4 }) + titik(X(-2), Y(-1), 5.5, G) + tk(X(-2) - 2, Y(-1) + 19, 'P(−2, −1)', { z: 13, b: 800 }) + kr(214, 30, 'objek', { z: 14, b: 800, c: H }) + kr(214, 50, 'imej', { z: 14, b: 800, c: M }) + kr(214, 84, 'pusat', { z: 13, b: 700 }) + kr(214, 101, '(−2, −1)', { z: 15, b: 800 }) + kr(214, 131, 'k =', { z: 16, b: 800 }) + pec(254, 126, '3', '2', 20, { z: 15, b: 800 }) + tk(150, 191, 'nyatakan pusat DAN faktor skala', { z: 13.5, b: 800 }));
    },
    huraianTransformasi() {
      const s = (x, y, S, o) => poli([[x, y], [x, y - 26 * S], [x + 18 * S, y]], o), a = { f: H, fo: .3, c: H }, b = { f: M, fo: .3, c: M };
      const k = (x, y, n, w, isi) => `<rect x="${x}" y="${y}" width="144" height="92" rx="8" stroke="#c9b8aa" stroke-width="1.4"/>` + tk(x + 72, y + 17, n, { z: 14, b: 800 }) + isi + tk(x + 72, y + 86, w, { z: 12.5, b: 700, c: M });
      return svg(300, 194, 'Translasi perlukan vektor. Pantulan perlukan garis pantulan. Putaran perlukan sudut, arah dan pusat. Pembesaran perlukan pusat dan faktor skala', k(2, 2, 'Translasi', 'vektor', s(34, 68, 1, a) + s(94, 58, 1, b) + panah(58, 58, 88, 50, { h: 7 })) + k(154, 2, 'Pantulan', 'garis pantulan', poli([[216, 68], [216, 40], [198, 68]], a) + poli([[236, 68], [236, 40], [254, 68]], b) + ln(226, 26, 226, 74, { p: '5 4', w: 2 }))
        + k(2, 100, 'Putaran', 'sudut, arah, pusat', poli([[74, 166], [74, 138], [96, 166]], a) + poli([[74, 166], [46, 166], [74, 144]], b) + titik(74, 166, 4, G) + g('M98 144C92 122 62 122 52 142', { w: 2 }) + panah(54, 138, 50, 147, { h: 7 })) + k(154, 100, 'Pembesaran', 'pusat, faktor skala', titik(178, 168, 4, G) + ln(178, 168, 268, 140, { p: '4 4', w: 1.2 }) + ln(178, 168, 268, 168, { p: '4 4', w: 1.2 }) + poli([[250, 168], [250, 130], [274, 168]], b) + poli([[214, 168], [214, 149], [226, 168]], a)));
    },
    kalisTukar() {
      const A = [40, 104], P1 = [110, 34], P2 = [130, 104], C = [200, 34];
      return svg(300, 150, 'Dua translasi: ikut laluan A dahulu atau B dahulu, sampai di tempat yang sama', panah(...A, P1[0] - 6, P1[1] + 6, { c: H, w: 2.8 }) + panah(P1[0] + 7, P1[1], C[0] - 9, C[1], { c: O, w: 2.8 }) + panah(A[0] + 7, A[1], P2[0] - 8, P2[1], { c: O, w: 2.8, p: '7 5' }) + panah(P2[0] + 5, P2[1] - 5, C[0] - 6, C[1] + 7, { c: H, w: 2.8, p: '7 5' }) + titik(...A, 7, G) + titik(...C, 8, M) + tk(66, 64, 'A', { z: 16, b: 800, c: H }) + tk(152, 24, 'B', { z: 16, b: 800, c: O }) + tk(84, 124, 'B', { z: 16, b: 800, c: O }) + tk(178, 84, 'A', { z: 16, b: 800, c: H }) + kr(214, 32, 'sampai di', { z: 13, b: 700, c: M }) + kr(214, 48, 'tempat sama', { z: 13, b: 800, c: M }) + tk(30, 124, 'mula', { z: 13, b: 700 }) + tk(150, 146, 'dua translasi: AB = BA', { z: 15, b: 800 }));
    },
    teselasiSyarat() {
      let s = ''; for (let j = 0; j < 4; j++) for (let i = -1; i < 4; i++) { const x = 8 + i * 34 + (j % 2) * 17, a = Math.max(8, x), b = Math.min(136, x + 34); if (b - a > 1) s += `<rect x="${a}" y="${8 + j * 20}" width="${b - a}" height="20" fill="${H}" fill-opacity="${(i + j + 4) % 2 ? .34 : .14}" stroke="${H}" stroke-width="1.6"/>`; }
      let c = ''; for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) c += bul(186 + i * 40, 28 + j * 40, 20, M, { f: .2 });
      return svg(300, 134, 'Bata tersusun rapat ialah teselasi. Bulatan bukan teselasi kerana ada ruang kosong', s + c + titik(206, 48, 5, G) + titik(246, 48, 5, G) + tk(72, 110, '✓ Teselasi', { z: 15, b: 800, c: H }) + tk(72, 128, 'tiada ruang kosong', { z: 13 }) + tk(226, 110, '✗ Bukan', { z: 15, b: 800, c: M }) + tk(226, 128, 'ada ruang kosong', { z: 13 }));
    },
    teselasiDua() {
      const R0 = 30, a = R0 * Math.cos(Math.PI / 8), okt = (cx, cy) => Array.from({ length: 8 }, (_, i) => [cx + R0 * Math.cos((22.5 + 45 * i) * Math.PI / 180), cy + R0 * Math.sin((22.5 + 45 * i) * Math.PI / 180)]), S = R0 * Math.sin(Math.PI / 8) * 2; let s = '';
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) s += poli(okt(34 + i * 2 * a, 34 + j * 2 * a), { f: H, fo: .2, c: H, w: 2 });
      for (let i = 0; i < 2; i++) { const x = 34 + a + i * 2 * a, y = 34 + a, h = S / Math.SQRT2; s += poli([[x - h, y], [x, y - h], [x + h, y], [x, y + h]], { f: O, fo: .5, c: O, w: 2 }); }
      return svg(300, 150, 'Oktagon sekata dan segi empat sama: 135° tambah 135° tambah 90° sama dengan 360° di setiap bucu', s + kr(196, 34, '2 oktagon', { z: 14, b: 800, c: H }) + kr(196, 52, '135° + 135°', { z: 13, b: 700 }) + kr(196, 80, '1 segi empat', { z: 14, b: 800, c: O }) + kr(196, 98, '90°', { z: 13, b: 700 }) + tk(150, 144, '135° + 135° + 90° = 360°', { z: 16, b: 800 }));
    },

    // ---------- T5 Bab 6 Trigonometri ----------
    cariTheta() { // Contoh 6(b), m/s 181
      const cx = 104, cy = 88, r = 66, p = a => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
      return svg(300, 196, 'kos θ = −0.4226: sudut rujukan sepadan 65°, sukuan II memberi 115° dan sukuan III memberi 245°', panah(20, cy, 190, cy, { h: 7 }) + panah(cx, 172, cx, 8, { h: 7 }) + `<circle cx="${cx}" cy="${cy}" r="${r}"/>` + ln(cx - r * .4226, p(115)[1], cx - r * .4226, p(245)[1], { c: O, w: 2, p: '5 4' }) + ln(cx, cy, ...p(115), { c: H, w: 3.4 }) + ln(cx, cy, ...p(245), { c: M, w: 3.4 }) + lengkok(cx, cy, 20, 115, 180, { c: H, w: 2 }) + lengkok(cx, cy, 26, 180, 245, { c: M, w: 2 }) + titik(...p(115), 6, H) + titik(...p(245), 6, M) + tk(cx - 50, cy - 8, '65°', { z: 13, b: 800, c: H }) + tk(cx - 50, cy + 20, '65°', { z: 13, b: 800, c: M }) + tk(p(115)[0] - 22, p(115)[1] - 4, '115°', { z: 15, b: 800, c: H }) + tk(p(245)[0] - 22, p(245)[1] + 14, '245°', { z: 15, b: 800, c: M }) + kr(194, 40, 'kos θ = −0.4226', { z: 13, b: 800, c: O }) + kr(200, 70, 'α = 65°', { z: 15, b: 800 }) + kr(200, 100, '180° − 65°', { z: 13, b: 700, c: H }) + kr(200, 118, '180° + 65°', { z: 13, b: 700, c: M }) + tk(150, 191, 'θ = 115° atau 245°', { z: 16, b: 800 }));
    },
    lakarSin() {
      const X = x => 36 + x * .66, Y = y => 74 - y * 44, P = [[0, 0], [90, 1], [180, 0], [270, -1], [360, 0]];
      return svg(300, 172, 'Lakar y = sin x: tanda lima titik setiap 90°, kemudian sambung dengan lengkung licin', panah(36, Y(0), 292, Y(0), { h: 7 }) + panah(36, 130, 36, 8, { h: 7 }) + keluk(x => Math.sin(x * Math.PI / 180), 0, 360, X, Y, { c: H, w: 3 }) + P.map(([x, y], i) => (y ? ln(X(x), Y(0), X(x), Y(y), { p: '4 4', w: 1.3 }) : '') + titik(X(x), Y(y), 6, M) + tk(X(x) + (i ? 0 : 4), 146, x + '°', { z: 13, b: 700 })).join('') + tk(28, Y(1) + 5, '1', { z: 13, a: 'end' }) + tk(28, Y(-1) + 5, '−1', { z: 13, a: 'end' }) + tk(X(90) + 36, Y(1) + 2, 'maks', { z: 13, b: 800, c: M }) + tk(X(270) + 34, Y(-1) + 4, 'min', { z: 13, b: 800, c: M }) + tk(150, 167, '5 titik utama, setiap 90°', { z: 14, b: 800 }));
    },

    // ---------- T5 Bab 7 Data terkumpul ----------
    bentukTaburan() {
      const k = (x, D, t, c, u) => D.map((h, i) => `<rect x="${x + i * 12.5}" y="${84 - h * 11}" width="12.5" height="${h * 11}" fill="${c}" fill-opacity=".28" stroke="${c}" stroke-width="1.5"/>`).join('') + ln(x - 3, 84, x + 90, 84, { w: 1.8 }) + tk(x + 43, 104, t, { z: 14, b: 800, c }) + tk(x + 43, 121, u, { z: 13, b: 700, c });
      return svg(300, 128, 'Simetri: kiri dan kanan sama. Pencong ke kanan: ekor panjang di kanan. Pencong ke kiri: ekor panjang di kiri', k(5, [1, 3, 5, 6, 5, 3, 1], 'Simetri', H, 'kiri = kanan') + k(106, [4, 6, 5, 3, 2, 1, .6], 'Pencong', M, 'ke kanan') + k(207, [.6, 1, 2, 3, 5, 6, 4], 'Pencong', O, 'ke kiri') + panah(160, 34, 190, 50, { c: M, h: 7 }) + tk(170, 22, 'ekor', { z: 13, b: 800, c: M }) + panah(238, 34, 212, 50, { c: O, h: 7 }) + tk(230, 22, 'ekor', { z: 13, b: 800, c: O }));
    },
    skalaGraf() {
      let d = ''; for (let i = 0; i <= 10; i++) d += `M${26 + i * 11} 16v110M26 ${16 + i * 11}h110`;
      return svg(300, 152, '2 cm ialah 10 kotak kecil mewakili 5 saat, jadi satu kotak kecil 0.5 saat', `<rect x="26" y="115" width="110" height="11" fill="${M}" fill-opacity=".5" stroke="none"/>` + g(d, { c: H, w: .8 }) + `<rect x="26" y="16" width="110" height="110" stroke="${H}" stroke-width="2.4"/>` + panah(15, 126, 15, 16, { dua: 1, w: 1.8, h: 6 }) + tk(81, 146, '2 cm', { z: 14, b: 800 }) + kr(150, 34, '2 cm = 10 kotak', { z: 14, b: 700 }) + kr(150, 56, '2 cm = 5 saat', { z: 14, b: 700, c: H }) + kr(150, 92, '1 kotak kecil', { z: 14, b: 800, c: M }) + kr(150, 121, '=', { z: 16, b: 800 }) + pec(176, 116, '5', '10', 24, { z: 15, b: 800 }) + kr(194, 121, '= 0.5 saat', { z: 15, b: 800, c: M }));
    },
    julatTerkumpul() { // Contoh 9, m/s 211
      const X = v => 22 + (v - 449.5) * .512;
      return svg(300, 150, 'Titik tengah kelas terendah 449.5 dan kelas tertinggi 949.5, julat 500. Kuartil pertama 614.5, kuartil ketiga 809.5, julat antara kuartil 195', ln(8, 66, 294, 66, { w: 1.8 }) + [449.5, 549.5, 649.5, 749.5, 849.5, 949.5].map((v, i) => ln(X(v), 61, X(v), 71, { w: 1.6 }) + tk(X(v), 87, v, { z: 13, b: i % 5 ? 600 : 800, c: i % 5 ? G : M })).join('') + panah(X(449.5), 30, X(949.5), 30, { c: M, dua: 1, w: 2.2 }) + tk(150, 20, 'julat = 949.5 − 449.5 = 500', { z: 15, b: 800, c: M }) + `<rect x="${r1(X(614.5))}" y="48" width="${r1(X(809.5) - X(614.5))}" height="18" fill="${H}" fill-opacity=".35" stroke="${H}"/>` + tk(X(614.5) - 8, 106, 'Q₁ = 614.5', { z: 13, b: 800, c: H }) + tk(X(809.5) + 12, 106, 'Q₃ = 809.5', { z: 13, b: 800, c: H }) + tk(150, 128, 'julat antara kuartil', { z: 14, b: 800, c: H }) + tk(150, 146, '809.5 − 614.5 = 195', { z: 15, b: 800, c: H }));
    },
    minJadual() { // Contoh 10, m/s 212
      return svg(300, 236, 'Jadual kelas, titik tengah x, kekerapan f dan fx. Hasil tambah f 95, hasil tambah fx 17 417.5, min 183.34', jadual(4, 4, [92, 68, 46, 86], 23, [['Kelas', 'x', 'f', 'fx'], ['150–159', '154.5', '8', '1 236'], ['160–169', '164.5', '12', '1 974'], ['170–179', '174.5', '15', '2 617.5'], ['180–189', '184.5', '24', '4 428'], ['190–199', '194.5', '20', '3 890'], ['200–209', '204.5', '16', '3 272'], ['Jumlah', '', ['95', O], ['17 417.5', M]]], { z: 13 }) + tk(64, 217, 'x̄ =', { z: 17, b: 800 }) + pec(122, 212, `<tspan fill="${M}">17 417.5</tspan>`, `<tspan fill="${O}">95</tspan>`, 72, { z: 15, b: 800 }) + kr(168, 217, '= 183.34', { z: 17, b: 800, c: H }));
    },

    // ---------- T5 Bab 8 Pemodelan ----------
    duniaModel() {
      return svg(300, 136, 'Masalah dunia sebenar ditukar kepada model matematik, diselesaikan, kemudian jawapannya ditafsir semula', kt(4, 36, 112, 58, ['Dunia sebenar', 'simpan duit di bank'], O, { z: 14, z2: 12, b2: 600, c2: G, j: 20 }).replace('simpan duit di bank', 'simpanan bank') + kt(184, 36, 112, 58, ['Matematik', 'I = Prt'], H, { z: 15, z2: 16, c2: G, j: 24 }) + g('M60 34C80 2 220 2 238 26', { w: 2.4, c: M }) + panah(234, 20, 239, 34, { c: M, h: 8 }) + g('M240 96C220 128 80 128 62 104', { w: 2.4, c: B }) + panah(66, 110, 61, 96, { c: B, h: 8 }) + tk(150, 30, 'tukar', { z: 14, b: 800, c: M }) + tk(150, 112, 'tafsir jawapan', { z: 14, b: 800, c: B }));
    },
    biasaTerbuka() { // m/s 229
      const b = (x, y, t, c, w = 700) => tk(x, y, t, { z: 13, c, b: w });
      return svg(300, 156, 'Soalan biasa: 40 000 penduduk, 45% kitar semula, 5 botol seminggu, semua maklumat ada. Soalan terbuka: tumpahan minyak, maklumat tidak cukup', kt(4, 4, 140, 34, 'Soalan biasa', H, { z: 15 }) + kt(156, 4, 140, 34, 'Soalan terbuka', M, { z: 15 }) + b(74, 60, '40 000 orang ✓', H) + b(74, 79, '45% kitar semula ✓', H) + b(74, 98, '5 botol seminggu ✓', H) + b(74, 117, 'jumlah botol = ?', G, 800) + b(226, 60, 'tumpahan minyak', G) + b(226, 79, 'saiz tumpahan ?', M) + b(226, 98, 'cara bersihkan ?', M) + b(226, 117, 'berapa lama?', G, 800) + ln(150, 48, 150, 148, { p: '4 5', w: 1.3 }) + tk(74, 144, 'terus hitung', { z: 14, b: 800, c: H }) + tk(226, 144, 'buat andaian dahulu', { z: 13.5, b: 800, c: M }));
    },
    enamKomponen() {
      const b = (x, y, n, a, c) => kt(x, y, 92, 44, [n, a], c, { z: 14, z2: 13, j: 16, b2: 700, c2: G, f: .14 });
      return svg(300, 170, 'Aliran 6 komponen: masalah, andaian, kira, semak, murnikan, lapor. Selepas murnikan, ulang semula dari andaian', b(2, 4, '1', 'Masalah', M) + b(104, 4, '2', 'Andaian', O) + b(206, 4, '3', 'Kira', H) + b(206, 82, '4', 'Semak', B) + b(104, 82, '5', 'Murnikan', '#6a3d9a') + kt(2, 82, 92, 44, ['6', 'Lapor'], G, { z: 14, z2: 13, j: 16, b2: 700, c2: G, f: .14 }) + panah(95, 26, 103, 26, { h: 6 }) + panah(197, 26, 205, 26, { h: 6 }) + panah(252, 50, 252, 80, { h: 7 }) + panah(205, 104, 197, 104, { h: 6 }) + panah(150, 80, 150, 50, { h: 7, c: '#6a3d9a', p: '5 4' }) + kr(156, 70, 'ulang', { z: 12.5, b: 800, c: '#6a3d9a' }) + g('M252 128V148H48V136', { w: 2 }) + panah(48, 140, 48, 128, { h: 7 }) + tk(150, 165, 'jika sudah masuk akal, terus lapor', { z: 13, b: 700 }));
    },
    andaianUbah() {
      return svg(300, 138, 'Contoh faedah mudah. Andaian: kadar faedah tetap, harga komputer tidak berubah. Pemboleh ubah: I, P, r, t', tk(150, 16, 'Contoh: menyimpan untuk komputer', { z: 13.5, b: 800 }) + `<rect x="4" y="26" width="142" height="106" rx="9" fill="${O}" fill-opacity=".1" stroke="${O}"/><rect x="154" y="26" width="142" height="106" rx="9" fill="${H}" fill-opacity=".1" stroke="${H}"/>` + tk(75, 48, 'Andaian', { z: 15, b: 800, c: O }) + tk(75, 72, 'kadar faedah', { z: 13 }) + tk(75, 88, 'tidak berubah', { z: 13 }) + tk(75, 108, 'harga komputer', { z: 13 }) + tk(75, 124, 'tidak berubah', { z: 13 }) + tk(225, 48, 'Pemboleh ubah', { z: 15, b: 800, c: H }) + ['I = faedah', 'P = prinsipal', 'r = kadar faedah', 't = masa'].map((s, i) => kr(172, 70 + i * 18, s, { z: 13 })).join(''));
    },
    semakMurni() {
      return svg(300, 166, 'Semak: masuk akal? Ya, lapor. Tidak, murnikan andaian dan kira semula', kt(90, 4, 120, 32, 'Jawapan', B, { z: 15 }) + panah(150, 38, 150, 52, { h: 6 }) + g('M150 54L222 82L150 110L78 82Z', { c: O, f: O, fo: .14, w: 2.2 }) + tk(150, 88, 'Masuk akal?', { z: 14, b: 800, c: O }) + panah(110, 98, 80, 128, { c: H, h: 7 }) + panah(190, 98, 220, 128, { c: M, h: 7 }) + tk(74, 114, 'Ya', { z: 14, b: 800, c: H }) + tk(232, 114, 'Tidak', { z: 14, b: 800, c: M }) + kt(10, 130, 120, 32, 'Lapor', H, { z: 15 }) + kt(170, 130, 126, 32, 'Murnikan', M, { z: 15 }) + g('M296 146H298V20H214', { c: M, w: 2, p: '5 4' }) + panah(222, 20, 212, 20, { c: M, h: 7 }) + tk(262, 14, 'ulang', { z: 13, b: 800, c: M }));
    },
  };
  window.NOTA_RAJAH = Object.assign(window.NOTA_RAJAH || {}, R);
})();
