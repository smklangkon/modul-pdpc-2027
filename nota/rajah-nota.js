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

  const R = {
    // ---------- T4 Bab 3 Penaakulan logik ----------
    ayatPernyataan() {
      return svg(300, 146, '2 + 3 = 5 benar dan 5 kurang daripada 2 palsu, kedua-duanya pernyataan. Awak sihat? tidak boleh ditentukan, jadi bukan pernyataan',
        jadual(4, 6, [104, 86, 102], 33, [['Ayat', 'Nilai', 'Pernyataan?'], ['2 + 3 = 5', ['Benar', H], ['✓ Ya', H]], ['5 &lt; 2', ['Palsu', M], ['✓ Ya', H]], ['Awak sihat?', ['Tiada', K], ['✗ Bukan', M]]]));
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
    penyangkal() {
      return svg(300, 104, 'Nombor perdana 2, 3, 5, 7, 11. Nombor 2 ialah genap, jadi 2 ialah contoh penyangkal', [2, 3, 5, 7, 11].map((n, i) => bul(34 + i * 58, 34, 22, i ? H : M, { f: i ? .14 : 1 }) + tk(34 + i * 58, 41, n, { z: 20, b: 800, c: i ? H : '#fff' })).join('') + tk(34, 76, 'genap!', { z: 14, b: 800, c: M }) + tk(179, 76, 'ganjil', { z: 14, b: 700, c: H }) + g('M70 62h218', { c: H, w: 1.6 }) + tk(150, 98, '2 menyangkal ayat itu', { z: 13, b: 700 }));
    },
    hujahKotak() {
      return svg(300, 146, 'Dua premis membawa kepada satu kesimpulan', kt(4, 6, 140, 46, ['Premis 1', 'maklumat diberi'], B, { z2: 13, b2: 600, c2: G }) + kt(156, 6, 140, 46, ['Premis 2', 'maklumat diberi'], B, { z2: 13, b2: 600, c2: G }) + panah(74, 56, 124, 88, { w: 2.4 }) + panah(226, 56, 176, 88, { w: 2.4 }) + kt(70, 92, 160, 48, ['∴ Kesimpulan', 'yang kita dapat'], H, { z: 16, z2: 13, b2: 600, c2: G }));
    },
    deduktifVenn() {
      return svg(300, 156, 'Set kucing berada di dalam set haiwan yang ada misai. Comel berada dalam set kucing, jadi Comel ada misai', `<ellipse cx="150" cy="78" rx="142" ry="72" fill="${O}" fill-opacity=".1" stroke="${O}"/><ellipse cx="150" cy="94" rx="92" ry="44" fill="${H}" fill-opacity=".16" stroke="${H}"/>` + tk(150, 34, 'ada misai', { z: 16, b: 800, c: O }) + tk(150, 78, 'kucing', { z: 16, b: 800, c: H }) + titik(118, 107, 6, M) + kr(130, 113, 'Comel', { z: 16, b: 800, c: M }));
    },
    bentukHujah() {
      const kad = (x, n, isi) => tk(x + 47, 18, n, { z: 14, b: 800 }) + `<rect x="${x}" y="26" width="94" height="92" rx="8" stroke-width="1.4" stroke="#c9b8aa"/>` + isi, baris = (x, y, a, t, c) => tk(x + 26, y, a, { z: 18, b: 800, c }) + tk(x + 60, y, t, { z: 15, b: 800, c });
      return svg(300, 124, 'Bentuk I: C dalam A, A dalam B. Bentuk II: p benar, maka q benar. Bentuk III: bukan q, maka bukan p',
        kad(2, 'Bentuk I', `<circle cx="49" cy="72" r="39" fill="${O}" fill-opacity=".1" stroke="${O}"/><circle cx="49" cy="82" r="24" fill="${H}" fill-opacity=".16" stroke="${H}"/>` + tk(49, 51, 'B', { b: 800, c: O }) + tk(49, 75, 'A', { b: 800, c: H }) + titik(41, 91, 4, M) + kr(47, 96, 'C', { b: 800, c: M, z: 13 }))
        + kad(103, 'Bentuk II', tk(130, 56, 'p', { z: 20, b: 800 }) + tk(164, 56, '✓', { z: 18, b: 800, c: H }) + panah(149, 64, 149, 84, { h: 7 }) + tk(130, 106, 'q', { z: 20, b: 800 }) + tk(164, 106, '✓', { z: 18, b: 800, c: H }))
        + kad(204, 'Bentuk III', tk(231, 56, 'q', { z: 20, b: 800 }) + tk(265, 56, '✗', { z: 18, b: 800, c: M }) + panah(250, 64, 250, 84, { h: 7 }) + tk(231, 106, 'p', { z: 20, b: 800 }) + tk(265, 106, '✗', { z: 18, b: 800, c: M })));
    },
    induktifTitik() {
      const k = (cx, n) => { let s = ''; for (let i = 0; i < n; i++) s += bul(cx - (n * 17) / 2 + i * 17, 24, 6, H) + bul(cx - (n * 17) / 2 + i * 17, 42, 6, H); return s + bul(cx - (n * 17) / 2 + n * 17, 42, 6, M) + tk(cx, 72, 2 * n + 1, { z: 19, b: 800 }) + tk(cx, 92, `2(${n}) + <tspan fill="${M}">1</tspan>`, { z: 14, b: 700, c: H }); };
      return svg(300, 130, 'Corak titik 3, 5, 7: setiap satu ialah 2 kali n tambah 1, jadi kesimpulan umum 2n + 1', k(46, 1) + k(144, 2) + k(248, 3) + tk(150, 122, `Corak umum: 2n + <tspan fill="${M}">1</tspan>`, { z: 17, b: 800, c: H }));
    },

    // ---------- T4 Bab 4 Operasi set ----------
    setSemesta() {
      return svg(300, 146, 'Set semesta ialah segi empat tepat dengan nombor 1 hingga 8. Bulatan A mengandungi 2, 4, 6, 8', `<rect x="4" y="4" width="292" height="112" rx="6"/><circle cx="128" cy="62" r="46" fill="${H}" fill-opacity=".14" stroke="${H}"/>` + tk(20, 26, 'ξ', { z: 18, b: 800 }) + tk(84, 28, 'A', { z: 17, b: 800, c: H })
        + [[112, 50, 2], [146, 52, 4], [114, 86, 6], [146, 86, 8]].map(([x, y, n]) => tk(x, y, n, { z: 17, b: 800, c: H })).join('') + [[206, 40, 1], [262, 52, 3], [214, 92, 5], [270, 98, 7]].map(([x, y, n]) => tk(x, y, n, { z: 17, b: 700 })).join('') + tk(150, 138, 'A = {nombor genap dalam ξ}', { z: 14, b: 700, c: H }));
    },
    kesIstimewa() {
      return svg(300, 140, 'Jika B di dalam A, persilangannya ialah B. Jika A dan B terpisah, persilangannya kosong', `<rect x="4" y="4" width="140" height="96" rx="5"/><circle cx="74" cy="52" r="41"/><circle cx="82" cy="60" r="21" fill="${M}" fill-opacity=".32"/>` + tk(57, 34, 'A', { z: 15, b: 800 }) + tk(82, 65, 'B', { z: 15, b: 800 }) + tk(74, 124, 'A ∩ B = B', { z: 16, b: 800, c: M })
        + '<rect x="156" y="4" width="140" height="96" rx="5"/><circle cx="193" cy="52" r="29"/><circle cx="259" cy="52" r="29"/>' + tk(193, 57, 'A', { z: 15, b: 800 }) + tk(259, 57, 'B', { z: 15, b: 800 }) + tk(226, 124, 'A ∩ B = ∅', { z: 16, b: 800, c: M }));
    },
    kiraKesatuan() {
      const v = venn(30, 4, 240, 104, { r: 42, l: 'i', x: 0, n: 0 });
      return svg(300, 164, 'A ada 18 murid, B ada 12 murid, 5 murid dalam kedua-duanya. 18 tambah 12 tolak 5 sama dengan 25', v.s + tk(v.a[0], 61, '13', { z: 18, b: 800 }) + tk(v.i[0], 61, '5', { z: 18, b: 800, c: M }) + tk(v.b[0], 61, '7', { z: 18, b: 800 }) + tk(56, 26, 'A: 18', { z: 14, b: 800, c: H }) + tk(244, 26, 'B: 12', { z: 14, b: 800, c: B })
        + tk(150, 132, '18 + 12 − 5 = 25', { z: 19, b: 800 }) + tk(150, 156, '5 dikira dua kali, jadi tolak sekali', { z: 13, b: 700, c: M }));
    },
    isiVenn() {
      const v = venn(4, 4, 292, 128, { r: 50, l: 'i', dy: 4 }), n = (x, y, a, t, c) => tk(x, y - 8, a, { z: 13, b: 700, c }) + tk(x, y + 14, t, { z: 19, b: 800, c });
      return svg(300, 160, 'Isi tengah 6 dahulu, kemudian A sahaja 14 dan B sahaja 9, akhir sekali luar 11', v.s + n(...v.i, '①', '6', M) + n(...v.a, '②', '14', H) + n(...v.b, '②', '9', H) + n(270, 106, '③', '11', B) + tk(150, 153, '14 + 6 + 9 + 11 = 40', { z: 16, b: 800 }));
    },
    caraLorek() {
      const k = (x, l, t, n) => { const v = venn(x, 4, 94, 72, { r: 23, l, x: 0, n: 0, c: M }); return v.s + tk(v.a[0], 46, 'A', { z: 13, b: 800 }) + tk(v.b[0], 46, 'B', { z: 13, b: 800 }) + tk(x + 47, 98, t, { z: 15, b: 800, c: M }) + tk(x + 47, 118, n, { z: 12.5, b: 700 }); };
      return svg(300, 126, 'A silang B: lorek bahagian bertindih. A kesatuan B: lorek kedua-dua bulatan. Pelengkap A kesatuan B: lorek di luar bulatan', k(2, 'i', 'A ∩ B', 'bertindih') + k(103, 'aib', 'A ∪ B', 'semua') + k(204, 'l', '(A ∪ B)′', 'di luar'));
    },
    rantauX() {
      const v = venn(4, 4, 292, 122, { r: 48, dy: 4 });
      return svg(300, 156, 'A sahaja 2x, persilangan 5, B sahaja x, luar 6, jumlah 50', v.s + tk(v.a[0], v.a[1] + 6, '2x', { z: 19, b: 800, c: H }) + tk(v.i[0], v.i[1] + 6, '5', { z: 19, b: 800, c: M }) + tk(v.b[0], v.b[1] + 6, 'x', { z: 19, b: 800, c: H }) + tk(274, 112, '6', { z: 19, b: 800, c: B }) + tk(258, 24, 'n(ξ) = 50', { z: 13, b: 700 }) + tk(150, 149, '2x + 5 + x + 6 = 50', { z: 17, b: 800 }));
    },

    // ---------- T4 Bab 5 Rangkaian ----------
    darjahGraf() {
      const P = [62, 112], Q = [128, 26], S = [194, 112];
      return svg(300, 164, 'Bucu P darjah 2, Q darjah 2, R darjah 4 kerana ada gelung. Jumlah darjah 8 bersamaan 2 kali 4 tepi', ln(...P, ...Q) + ln(...Q, ...S) + ln(...P, ...S) + g('M194 112C232 62 268 110 194 112', { c: M, w: 2.6 }) + [P, Q, S].map(p => titik(...p, 7, H)).join('') + tk(44, 108, 'P', { z: 16, b: 800 }) + tk(108, 24, 'Q', { z: 16, b: 800 }) + tk(196, 136, 'R', { z: 16, b: 800 }) + tk(256, 60, 'gelung', { z: 14, b: 800, c: M }) + tk(256, 77, '= 2 darjah', { z: 12.5, b: 700, c: M })
        + tk(62, 136, 'd = 2', { z: 14, b: 700, c: H }) + tk(168, 22, 'd = 2', { z: 14, b: 700, c: H }) + tk(232, 136, 'd = 4', { z: 14, b: 700, c: H }) + tk(150, 159, '2 + 2 + 4 = 8 = 2 × 4 tepi', { z: 15, b: 800 }));
    },
    jenisGraf() {
      const t = (x, f) => { const P = [[x + 14, 78], [x + 47, 20], [x + 80, 78]]; return f(P) + P.map(p => titik(...p, 6, H)).join(''); }, E = [[0, 1], [1, 2], [2, 0]];
      const pendek = ([a, b], [c, d]) => { const l = Math.hypot(c - a, d - b), k = 9 / l; return [a + (c - a) * k, b + (d - b) * k, c - (c - a) * k, d - (d - b) * k]; };
      return svg(300, 138, 'Tiga jenis graf: graf mudah, graf terarah dengan anak panah, graf berpemberat dengan nombor', t(3, P => E.map(([a, b]) => ln(...P[a], ...P[b])).join('')) + t(103, P => E.map(([a, b]) => panah(...pendek(P[a], P[b]), { c: M, w: 2.2 })).join('')) + t(203, P => E.map(([a, b]) => ln(...P[a], ...P[b])).join('') + tk(222, 46, '4', { b: 800, c: M, z: 15 }) + tk(278, 46, '6', { b: 800, c: M, z: 15 }) + tk(250, 95, '3', { b: 800, c: M, z: 15 }))
        + [['Mudah', 'tiada gelung', 50], ['Terarah', 'ada arah', 150], ['Berpemberat', 'ada nilai', 250]].map(([a, b, x]) => tk(x, 115, a, { z: 14, b: 800 }) + tk(x, 132, b, { z: 12.5 })).join(''));
    },
    pokokMin() {
      const V = { A: [28, 46], B: [150, 20], C: [272, 46], D: [84, 122], E: [216, 122] }, E = [['B', 'C', 7, 216, 24], ['B', 'D', 5, 106, 66], ['B', 'E', 6, 194, 66], ['D', 'E', 2, 150, 140, 1], ['A', 'D', 3, 44, 92, 1], ['A', 'B', 4, 84, 26, 1], ['C', 'E', 4, 256, 92, 1]];
      return svg(300, 178, 'Pokok berpemberat minimum: pilih tepi 2, 3, 4 dan 4, jumlah 13. Tepi 5, 6 dan 7 tidak dipilih', E.map(([a, b, n, x, y, p]) => ln(...V[a], ...V[b], p ? { c: H, w: 4.4 } : { c: '#b9a99d', w: 1.8, p: '5 5' }) + tk(x, y, n, { z: 16, b: 800, c: p ? H : K })).join('') + Object.entries(V).map(([n, p]) => bul(...p, 11, G, { k: 1 }) + tk(p[0], p[1] + 5, n, { z: 14, b: 800 })).join('') + tk(150, 171, 'Jumlah = 2 + 3 + 4 + 4 = 13', { z: 16, b: 800, c: H }));
    },
    laluanPendek() {
      const V = { A: [24, 76], B: [150, 20], C: [150, 132], D: [276, 76] }, E = [['A', 'B', 4, 78, 40], ['B', 'D', 6, 222, 40], ['B', 'C', 2, 162, 81], ['A', 'C', 3, 78, 124, 1], ['C', 'D', 5, 222, 124, 1]];
      return svg(300, 176, 'Dari A ke D: laluan A ke C ke D paling pendek, 3 tambah 5 sama dengan 8 km', E.map(([a, b, n, x, y, p]) => ln(...V[a], ...V[b], p ? { c: H, w: 4.4 } : { c: '#b9a99d', w: 2 }) + tk(x, y, n, { z: 16, b: 800, c: p ? H : K })).join('') + Object.entries(V).map(([n, p]) => bul(...p, 12, n === 'A' || n === 'D' ? M : G, { k: 1 }) + tk(p[0], p[1] + 5, n, { z: 14, b: 800 })).join('') + tk(150, 168, 'A → C → D = 3 + 5 = 8 km', { z: 16, b: 800, c: H }));
    },

    // ---------- T4 Bab 6 Ketaksamaan linear ----------
    // Rajah asal yang dilukis semula supaya label lebih jelas
    net() {
      const V = { P: [40, 34], Q: [148, 20], R: [262, 44], S: [82, 122], T: [214, 128] }, E = [['P', 'Q'], ['Q', 'R'], ['P', 'S'], ['Q', 'S'], ['Q', 'T'], ['R', 'T'], ['S', 'T']];
      return svg(300, 172, 'Graf dengan 5 bucu P, Q, R, S, T dan 7 tepi', E.map(([a, b]) => ln(...V[a], ...V[b], { c: O, w: 3 })).join('') + Object.entries(V).map(([n, p]) => bul(...p, 13, M) + tk(p[0], p[1] + 5, n, { z: 14, b: 800, c: '#fff' })).join('') + tk(90, 166, 'n(V) = 5 bucu', { z: 15, b: 800, c: M }) + tk(218, 166, 'n(E) = 7 tepi', { z: 15, b: 800, c: O }));
    },
    tree() {
      const t = (x, E, c) => { const V = [[14, 20], [70, 12], [120, 34], [30, 86], [100, 90]].map(p => [p[0] + x, p[1]]); return E.map(([a, b, d]) => ln(...V[a], ...V[b], d ? { c: '#c9b8aa', w: 1.6, p: '4 5' } : { c, w: 3 })).join('') + V.map(p => titik(...p, 6, G)).join(''); };
      return svg(300, 146, 'Kiri: graf asal dengan litar. Kanan: pokok, iaitu subgraf yang menyambung semua bucu tanpa litar', t(2, [[0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4]], O) + panah(134, 52, 160, 52, { w: 2.4 }) + t(164, [[0, 1], [1, 2, 1], [0, 3, 1], [1, 3], [1, 4], [2, 4], [3, 4, 1]], H) + tk(68, 118, 'Graf', { z: 15, b: 800, c: O }) + tk(68, 136, '5 bucu, 7 tepi', { z: 13 }) + tk(230, 118, 'Pokok', { z: 15, b: 800, c: H }) + tk(230, 136, '5 bucu, 4 tepi', { z: 13 }));
    },
    reg() {
      const X = x => 34 + x * 46, Y = y => 142 - y * 24;
      return svg(300, 164, 'Garis y = x + 1. Di sebelah atas garis y lebih besar daripada x + 1. Di sebelah bawah garis y kurang daripada x + 1', poli([[X(0), Y(1)], [X(4.2), Y(5.2)], [X(0), Y(5.2)]], { f: O, fo: .16, s: 1 }) + poli([[X(0), Y(1)], [X(4.2), Y(5.2)], [X(4.9), Y(5.2)], [X(4.9), Y(0)], [X(0), Y(0)]], { f: H, fo: .18, s: 1 }) + panah(X(0), Y(0), 284, Y(0), { h: 7 }) + panah(X(0), Y(0), X(0), 6, { h: 7 }) + ln(X(0), Y(1), X(4.2), Y(5.2), { c: M, w: 3.4 }) + tk(X(1.15), Y(4.2), 'y &gt; x + 1', { z: 16, b: 800, c: O }) + tk(X(3.35), Y(1.3), 'y &lt; x + 1', { z: 16, b: 800, c: H }) + tk(X(1.15), Y(3.45), 'sebelah atas', { z: 13, b: 700, c: O }) + tk(X(3.35), Y(.55), 'sebelah bawah', { z: 13, b: 700, c: H }) + tk(290, Y(0) + 16, 'x') + tk(18, 16, 'y') + tk(22, Y(1) + 5, '1', { z: 13 }));
    },
    sys() {
      const X = x => 40 + x * 36, Y = y => 138 - y * 27;
      return svg(300, 162, 'Rantau R dibatasi oleh y ≥ 0, y ≤ x dan x + y ≤ 6', poli([[X(0), Y(0)], [X(6), Y(0)], [X(3), Y(3)]], { f: H, fo: .25, s: 1 }) + panah(X(0), Y(0), 286, Y(0), { h: 7 }) + panah(X(0), Y(0), X(0), 8, { h: 7 }) + ln(X(0), Y(0), X(4.2), Y(4.2), { c: M, w: 3 }) + ln(X(1.8), Y(4.2), X(6), Y(0), { c: B, w: 3 }) + tk(X(4.3) + 30, Y(4.2) + 8, 'y = x', { z: 15, b: 800, c: M }) + tk(X(4.7) + 34, Y(1.6), 'x + y = 6', { z: 15, b: 800, c: B }) + tk(X(3), Y(1), 'R', { z: 22, b: 800, c: H }) + tk(X(6), Y(0) + 18, '6', { z: 13 }) + tk(22, 18, 'y') + tk(290, Y(0) + 18, 'x'));
    },
    frasaSimbol() {
      const X = x => 176 + x * 11.2, b = (i, t, s, isi, k) => { const y = 34 + i * 40, c = k > 0 ? H : M; return kr(2, y - 2, t, { z: 13, b: 700 }) + kr(2, y + 14, s, { z: 15, b: 800, c }) + ln(158, y, 296, y, { w: 1.6 }) + tk(X(5), y + 20, '5', { z: 13 }) + panah(X(5), y, k > 0 ? 296 : 158, y, { c, w: 4, h: 9 }) + bul(X(5), y, 6, c, { k: !isi, w: 2.6 }); };
      return svg(300, 180, 'Melebihi 5: x lebih besar daripada 5. Kurang daripada 5. Sekurang-kurangnya 5: 5 termasuk. Selebih-lebihnya 5: 5 termasuk', b(0, 'melebihi 5', 'x &gt; 5', 0, 1) + b(1, 'kurang daripada 5', 'x &lt; 5', 0, -1) + b(2, 'sekurang-kurangnya 5', 'x ≥ 5', 1, 1) + b(3, 'selebih-lebihnya 5', 'x ≤ 5', 1, -1));
    },
    bajetBeli() {
      return svg(300, 142, 'x pen kali RM2 ialah 2x, y buku kali RM3 ialah 3y, jumlahnya kurang daripada atau sama dengan 20', kt(4, 4, 134, 62, ['x pen', 'RM2 × x = 2x'], H, { z: 16, z2: 14, b2: 700, c2: G, j: 22 }) + kt(162, 4, 134, 62, ['y buku', 'RM3 × y = 3y'], O, { z: 16, z2: 14, b2: 700, c2: G, j: 22 }) + tk(150, 42, '+', { z: 20, b: 800 }) + panah(71, 70, 110, 92, { w: 2 }) + panah(229, 70, 150, 92, { w: 2 }) + tk(150, 118, '<tspan fill="' + H + '">2x</tspan> + <tspan fill="' + O + '">3y</tspan> ≤ 20', { z: 24, b: 800 }) + tk(150, 138, 'tidak melebihi RM20', { z: 13, b: 700, c: M }));
    },
    paduSempang() {
      const k = (x, p, isi, a, b, c) => panah(x + 12, 104, x + 128, 104, { h: 6 }) + panah(x + 12, 104, x + 12, 8, { h: 6 }) + ln(x + 18, 98, x + 112, 24, { c, w: 3.4, p: p ? '8 7' : '' }) + bul(x + 65, 61, 6.5, c, { k: !isi, w: 2.6 }) + tk(x + 68, 128, a, { z: 14, b: 800, c }) + tk(x + 68, 147, b, { z: 13, b: 700 });
      return svg(300, 154, 'Garis padu bagi simbol lebih besar atau sama dan kurang atau sama: titik pada garis dikira. Garis sempang bagi simbol lebih besar dan kurang: titik pada garis tidak dikira', k(2, 0, 1, '≥ atau ≤', 'titik dikira', H) + k(154, 1, 0, '&gt; atau &lt;', 'titik tidak dikira', M));
    },
    langkahLorek() {
      const k = (x, n, t, d, l) => { const X = v => x + 8 + v * 18, Y = v => 88 - v * 18; return (l ? poli([[X(0), Y(0)], [X(4), Y(0)], [X(2), Y(2)]], { f: H, fo: .3, s: 1 }) : '') + panah(X(0), Y(0), x + 94, Y(0), { h: 5 }) + panah(X(0), Y(0), X(0), 10, { h: 5 }) + ln(X(0), Y(0), X(3.8), Y(3.8), { c: H, w: 2.6 }) + ln(X(.2), Y(3.8), X(4), Y(0), { c: M, w: 2.6, p: d ? '6 5' : '' }) + tk(x + 47, 112, n, { z: 16, b: 800 }) + tk(x + 47, 131, t, { z: 12.5, b: 700 }); };
      return svg(300, 138, 'Langkah 1 lukis garis, langkah 2 pilih padu atau sempang, langkah 3 lorek rantau sepunya', k(2, '①', 'lukis garis', 0, 0) + k(103, '②', 'padu/sempang', 1, 0) + k(204, '③', 'lorek rantau', 1, 1));
    },
    titikBoleh() {
      const m = (x, y, ok) => bul(x, y, 5, ok ? H : M) + tk(x + 15, y + 6, ok ? '✓' : '✗', { z: 17, b: 800, c: ok ? H : M });
      return svg(300, 172, 'Titik dalam rantau dan pada garis padu boleh. Titik pada garis sempang dan di luar rantau tidak boleh', poli([[40, 142], [232, 142], [136, 46]], { f: H, fo: .16, s: 1 }) + panah(40, 142, 280, 142, { h: 7 }) + panah(40, 142, 40, 12, { h: 7 }) + ln(40, 142, 160, 22, { c: G, w: 3 }) + ln(112, 22, 232, 142, { c: G, w: 3, p: '8 7' }) + m(130, 112, 1) + m(80, 102, 1) + m(186, 96, 0) + m(240, 62, 0) + kr(48, 72, 'garis', { z: 12.5 , b: 700 }) + kr(48, 87, 'padu', { z: 12.5, b: 700 }) + kr(218, 108, 'garis', { z: 12.5, b: 700 }) + kr(218, 123, 'sempang', { z: 12.5, b: 700 }) + tk(262, 86, 'di luar', { z: 13, b: 700 }) + tk(136, 134, 'dalam rantau', { z: 12.5, b: 700, c: H }) + tk(100, 166, '✓ boleh', { z: 14, b: 800, c: H }) + tk(206, 166, '✗ tidak boleh', { z: 14, b: 800, c: M }));
    },
    bucuMaks() { // y ≥ 0, y ≤ x, x + y ≤ 6; kutipan 2x + 3y
      const X = x => 34 + x * 34, Y = y => 134 - y * 27;
      return svg(300, 184, 'Kutipan 2x tambah 3y pada bucu rantau: RM0 di (0, 0), RM12 di (6, 0) dan RM15 di (3, 3). Paling tinggi RM15', petak(X, Y, 6, 4) + poli([[X(0), Y(0)], [X(6), Y(0)], [X(3), Y(3)]], { f: H, fo: .2, c: H, w: 2.6 }) + panah(X(0), Y(0), 262, Y(0), { h: 7 }) + panah(X(0), Y(0), X(0), 10, { h: 7 }) + titik(X(0), Y(0), 5.5, G) + titik(X(6), Y(0), 5.5, G) + titik(X(3), Y(3), 7, M) + tk(X(3), Y(3) - 13, '(3, 3): RM15 paling tinggi', { z: 14, b: 800, c: M }) + tk(X(6) - 2, Y(0) + 19, '(6, 0): RM12', { z: 13, b: 700 }) + tk(X(0) + 24, Y(0) + 19, '(0, 0): RM0', { z: 13, b: 700 }) + tk(150, 178, 'Kutipan = 2x + 3y', { z: 15, b: 800 }) + tk(272, Y(0) + 4, 'x') + tk(X(0) - 12, 18, 'y'));
    },

    // ---------- T4 Bab 7 Graf gerakan ----------
    paksiJM() {
      const X = x => 60 + x * 72, Y = y => 126 - y * .72;
      return svg(300, 172, 'Paksi mengufuk ialah masa dan paksi mencancang ialah jarak. Titik (2, 120) bermaksud selepas 2 jam, jarak 120 km', panah(60, 126, 288, 126, { h: 8 }) + panah(60, 126, 60, 10, { h: 8 }) + ln(X(2), Y(0), X(2), Y(120), { p: '5 5', w: 1.6 }) + ln(X(0), Y(120), X(2), Y(120), { p: '5 5', w: 1.6 }) + titik(X(2), Y(120), 7, M) + tk(X(2), 144, '2', { z: 14, b: 700 }) + tk(52, Y(120) + 5, '120', { z: 14, b: 700, a: 'end' }) + kr(70, 20, 'Jarak (km)', { z: 15, b: 800, c: O }) + tk(250, 163, 'Masa (jam)', { z: 15, b: 800, c: H }) + kr(X(2) + 12, Y(120) - 4, '2 jam,', { z: 14, b: 700, c: M }) + kr(X(2) + 12, Y(120) + 14, '120 km', { z: 14, b: 700, c: M }));
    },
    dt() {
      const Y0 = 130;
      return svg(300, 172, 'Garis naik: bergerak. Garis mendatar: pegun. Garis turun: kembali', panah(34, Y0, 292, Y0, { h: 7 }) + panah(34, Y0, 34, 8, { h: 7 }) + ln(34, Y0, 112, 48, { c: H, w: 4 }) + ln(112, 48, 188, 48, { c: O, w: 4 }) + ln(188, 48, 262, Y0, { c: M, w: 4 }) + ln(112, 48, 112, Y0, { p: '4 5', w: 1.3 }) + ln(188, 48, 188, Y0, { p: '4 5', w: 1.3 }) + tk(76, 150, 'bergerak', { z: 14, b: 800, c: H }) + tk(150, 150, 'pegun', { z: 14, b: 800, c: O }) + tk(226, 150, 'kembali', { z: 14, b: 800, c: M }) + kr(42, 20, 'Jarak', { b: 700 }) + tk(276, 168, 'Masa', { b: 700 }) + tk(150, 38, 'jarak tidak berubah', { z: 13, b: 700, c: O }));
    },
    curamLaju() {
      const X = x => 44 + x * 74, Y = y => 134 - y * .92;
      return svg(300, 172, 'Garis A lebih curam: 120 km dalam 2 jam, laju 60 km/j. Garis B: 60 km dalam 2 jam, laju 30 km/j', panah(44, 134, 288, 134, { h: 7 }) + panah(44, 134, 44, 8, { h: 7 }) + ln(X(0), Y(0), X(2), Y(120), { c: M, w: 4 }) + ln(X(0), Y(0), X(2), Y(60), { c: H, w: 4 }) + ln(X(2), Y(0), X(2), Y(120), { p: '4 5', w: 1.4 }) + kr(X(2) + 8, Y(120) + 8, 'A: 60 km/j', { z: 15, b: 800, c: M }) + kr(X(2) + 8, Y(120) + 26, 'lebih laju', { z: 13, b: 700, c: M }) + kr(X(2) + 8, Y(60) + 5, 'B: 30 km/j', { z: 15, b: 800, c: H }) + tk(X(2), 152, '2 jam', { z: 13, b: 700 }) + tk(38, Y(120) + 5, '120', { z: 13, a: 'end' }) + tk(38, Y(60) + 5, '60', { z: 13, a: 'end' }) + tk(150, 169, '120 km lawan 60 km dalam masa yang sama', { z: 12.5, b: 700 }));
    },
    lajuPurata() {
      const X = x => 40 + x * 3.35, Y = y => 126 - y * 10.4;
      return svg(300, 176, '6 km dalam 30 minit, berhenti 10 minit, 4 km lagi dalam 20 minit. Jumlah 10 km dalam 60 minit', panah(40, 126, 290, 126, { h: 7 }) + panah(40, 126, 40, 6, { h: 7 }) + garis([[X(0), Y(0)], [X(30), Y(6)]], { c: H, w: 4 }) + garis([[X(30), Y(6)], [X(40), Y(6)]], { c: O, w: 4 }) + garis([[X(40), Y(6)], [X(60), Y(10)]], { c: H, w: 4 }) + [30, 40, 60].map(v => ln(X(v), Y(0), X(v), Y(v === 60 ? 10 : 6), { p: '4 5', w: 1.2 }) + tk(X(v), 144, v, { z: 13 })).join('') + tk(34, Y(6) + 5, '6', { z: 13, a: 'end' }) + tk(34, Y(10) + 5, '10', { z: 13, a: 'end' }) + tk(157, 54, 'berhenti', { z: 13, b: 800, c: O }) + kr(48, 16, 'km', { z: 13, b: 700 }) + tk(278, 144, 'minit', { z: 13, b: 700 }) + tk(150, 170, '10 km dalam 1 jam = 10 km/j', { z: 15, b: 800 }));
    },
    tukarUnit() {
      const b = (y, a, k, c, e, w) => kt(2, y, 84, 40, a, w, { z: 16 }) + panah(90, y + 20, 212, y + 20, { c: G, w: 2.2 }) + tk(150, y + 12, k, { z: 14, b: 800 }) + kt(216, y, 82, 40, c, w, { z: 16 }) + tk(150, y + 58, e, { z: 14, b: 700, c: w });
      return svg(300, 142, 'minit bahagi 60 menjadi jam: 30 minit ialah 0.5 jam. km/j darab 1000 bahagi 3600 menjadi m/s: 72 km/j ialah 20 m/s', b(4, 'minit', '÷ 60', 'jam', '30 minit = 0.5 jam', H) + b(76, 'km/j', '× 1 000 ÷ 3 600', 'm/s', '72 km/j = 20 m/s', O));
    },
    paksiLM() {
      const X = x => 60 + x * 14, Y = y => 126 - y * 4.3;
      return svg(300, 172, 'Paksi mengufuk ialah masa dan paksi mencancang ialah laju. Titik (10, 20) bermaksud pada saat ke-10, laju 20 m/s', panah(60, 126, 288, 126, { h: 8 }) + panah(60, 126, 60, 10, { h: 8 }) + ln(X(10), Y(0), X(10), Y(20), { p: '5 5', w: 1.6 }) + ln(X(0), Y(20), X(10), Y(20), { p: '5 5', w: 1.6 }) + titik(X(10), Y(20), 7, M) + tk(X(10), 144, '10', { z: 14, b: 700 }) + tk(52, Y(20) + 5, '20', { z: 14, b: 700, a: 'end' }) + kr(70, 20, 'Laju (m/s)', { z: 15, b: 800, c: O }) + tk(262, 163, 'Masa (s)', { z: 15, b: 800, c: H }) + kr(X(10) + 12, Y(20) - 4, 'saat ke-10,', { z: 14, b: 700, c: M }) + kr(X(10) + 12, Y(20) + 14, 'laju 20 m/s', { z: 14, b: 700, c: M }));
    },
    vt() {
      const Y0 = 130;
      return svg(300, 172, 'Garis naik: pecutan. Garis mendatar: laju seragam. Garis turun: nyahpecutan', panah(28, Y0, 292, Y0, { h: 7 }) + panah(28, Y0, 28, 8, { h: 7 }) + ln(28, Y0, 96, 48, { c: H, w: 4 }) + ln(96, 48, 184, 48, { c: O, w: 4 }) + ln(184, 48, 262, Y0, { c: M, w: 4 }) + ln(96, 48, 96, Y0, { p: '4 5', w: 1.3 }) + ln(184, 48, 184, Y0, { p: '4 5', w: 1.3 }) + tk(60, 150, 'pecutan', { z: 14, b: 800, c: H }) + tk(140, 150, 'seragam', { z: 14, b: 800, c: O }) + tk(230, 150, 'nyahpecutan', { z: 14, b: 800, c: M }) + kr(36, 20, 'Laju', { b: 700 }) + tk(276, 168, 'Masa', { b: 700 }) + tk(140, 38, 'laju tetap', { z: 13, b: 700, c: O }));
    },
    pecutanCuram() {
      const X = x => 46 + x * 30, Y = y => 136 - y * 3.7;
      return svg(300, 192, 'Laju bertambah dari 10 kepada 30 m/s dalam 5 saat: naik 20, ke kanan 5, pecutan 4 m/s²', panah(46, 136, 232, 136, { h: 7 }) + panah(46, 136, 46, 8, { h: 7 }) + ln(X(0), Y(10), X(5), Y(10), { c: O, w: 2, p: '5 5' }) + ln(X(5), Y(10), X(5), Y(30), { c: M, w: 2, p: '5 5' }) + ln(X(0), Y(10), X(5), Y(30), { c: H, w: 4 }) + tk(X(2.5), Y(10) + 18, 'masa 5 s', { z: 14, b: 800, c: O }) + kr(X(5) + 8, Y(20) - 2, 'laju naik', { z: 14, b: 800, c: M }) + kr(X(5) + 8, Y(20) + 16, '20 m/s', { z: 14, b: 800, c: M }) + tk(38, Y(10) + 5, '10', { z: 13, a: 'end' }) + tk(38, Y(30) + 5, '30', { z: 13, a: 'end' }) + tk(X(5), 154, '5', { z: 13 }) + tk(62, 173, 'Pecutan =', { z: 15, b: 800, a: 'middle' }) + pec(116, 168, '20', '5', 26, { z: 15, b: 800 }) + kr(138, 173, '= 4 m/s²', { z: 15, b: 800, c: H }));
    },
    luasJarak() {
      const X = x => 40 + x * 9.4, Y = y => 124 - y * 4.6;
      return svg(300, 168, 'Luas segi tiga 100 m dan luas segi empat tepat 300 m, jumlah jarak 400 m', poli([[X(0), Y(0)], [X(10), Y(20)], [X(10), Y(0)]], { f: O, fo: .25, s: 1 }) + poli([[X(10), Y(0)], [X(10), Y(20)], [X(25), Y(20)], [X(25), Y(0)]], { f: H, fo: .22, s: 1 }) + panah(40, 124, 292, 124, { h: 7 }) + panah(40, 124, 40, 6, { h: 7 }) + garis([[X(0), Y(0)], [X(10), Y(20)], [X(25), Y(20)]], { c: G, w: 3.4 }) + ln(X(10), Y(0), X(10), Y(20), { p: '4 5', w: 1.4 }) + ln(X(25), Y(0), X(25), Y(20), { w: 1.6 }) + tk(X(6.9), Y(3.4), '100 m', { z: 14, b: 800, c: O }) + tk(X(17.5), Y(9), '300 m', { z: 18, b: 800, c: H }) + tk(X(10), 142, '10 s', { z: 13 }) + tk(X(25), 142, '25 s', { z: 13 }) + tk(33, Y(20) + 5, '20', { z: 13, a: 'end' }) + kr(48, 16, 'm/s', { z: 13, b: 700 }) + tk(150, 163, 'Jarak = 100 + 300 = 400 m', { z: 16, b: 800 }));
    },

    // ---------- T4 Bab 8 Serakan data tak terkumpul ----------
    serakanDua() {
      const X = x => 14 + x * 27, b = (y, D, c, t) => { const n = {}; return gnombor(8, 292, y, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], X) + D.map(d => { n[d] = (n[d] || 0) + 1; return bul(X(d), y - 2 - n[d] * 13, 6, c, { w: 0 }); }).join('') + tk(150, y - 52, t, { z: 14, b: 800, c }); };
      return svg(300, 176, 'Data rapat antara 5 dan 7: serakan kecil. Data dari 1 hingga 10: serakan besar', b(66, [5, 6, 6, 6, 7, 7, 5], H, 'Rapat: serakan kecil') + b(152, [1, 3, 4, 6, 8, 9, 10], M, 'Berjauhan: serakan besar'));
    },
    aliAbu() {
      const X = x => 30 + x * 25.5, b = (y, n, D, c, t) => { const k = {}; return kr(2, y - 26, n, { z: 15, b: 800, c }) + gnombor(48, 296, y, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], X) + D.map(d => { k[d] = (k[d] || 0) + 1; return bul(X(d), y - 1 - k[d] * 12, 5.5, c, { w: 0 }); }).join('') + tk(150, y + 37, t, { z: 13, b: 700, c }); };
      return svg(300, 180, 'Markah Ali 8, 8, 9, 8 berkumpul. Markah Abu 2, 10, 5, 9 berselerak', b(46, 'Ali', [8, 8, 9, 8], H, 'julat = 9 − 8 = 1') + b(138, 'Abu', [2, 10, 5, 9], M, 'julat = 10 − 2 = 8'));
    },
    dot() {
      const X = x => 20 + x * 32, D = [[1, 1], [2, 3], [3, 4], [4, 2], [5, 1]];
      return svg(300, 152, 'Plot titik dan plot batang-dan-daun bagi data yang sama jenis', tk(98, 14, 'Plot titik', { z: 14, b: 800, c: H }) + gnombor(30, 200, 106, [1, 2, 3, 4, 5], X) + D.map(([v, n]) => Array.from({ length: n }, (_, i) => bul(X(v), 94 - i * 17, 6.5, H, { w: 0 })).join('')).join('') + tk(250, 14, 'Batang', { z: 13, b: 800, c: O }) + tk(250, 29, 'dan daun', { z: 13, b: 800, c: O }) + ln(240, 38, 240, 112, { w: 1.6 }) + [['1', '2 5'], ['2', '0 3 7'], ['3', '1 4']].map(([a, b], i) => tk(228, 56 + i * 24, a, { z: 15, b: 800, c: O }) + kr(248, 56 + i * 24, b, { z: 15, b: 700 })).join('') + tk(98, 146, 'satu titik = satu data', { z: 13 }) + tk(248, 146, '2 | 3 = 23', { z: 13 }));
    },
    minMedian() {
      const b = (x, y, D, k) => D.map((d, i) => `<rect x="${x + i * 36}" y="${y}" width="32" height="32" rx="6" fill="${H}" fill-opacity="${k.includes(i) ? .9 : .08}" stroke="${H}"/>` + tk(x + 16 + i * 36, y + 22, d, { z: 17, b: 800, c: k.includes(i) ? '#fff' : G })).join('');
      return svg(300, 172, '5 data: median ialah nilai ketiga, 4. 4 data: median ialah purata 4 dan 6, iaitu 5', tk(150, 14, 'N ganjil: ambil yang tengah', { z: 13, b: 700 }) + b(62, 22, [2, 3, 4, 7, 9], [2]) + tk(150, 74, 'median = 4', { z: 15, b: 800, c: H }) + tk(150, 104, 'N genap: purata dua yang tengah', { z: 13, b: 700 }) + b(80, 112, [2, 4, 6, 8], [1, 2]) + tk(150, 165, 'median = (4 + 6) ÷ 2 = 5', { z: 15, b: 800, c: H }));
    },
    julatGaris() {
      const X = x => 8 + x * 13.4;
      return svg(300, 116, 'Data 5, 9, 12, 20. Julat ialah 20 tolak 5 sama dengan 15', gnombor(20, 294, 76, [5, 9, 12, 20], X) + [5, 9, 12, 20].map(d => bul(X(d), 64, 6.5, d === 5 || d === 20 ? M : H, { w: 0 })).join('') + panah(X(5), 38, X(20), 38, { c: M, w: 2.4, dua: 1 }) + tk(X(12.5), 28, 'julat = 20 − 5 = 15', { z: 15, b: 800, c: M }) + tk(X(5), 111, 'terkecil', { z: 13, b: 700, c: M }) + tk(X(20) - 8, 111, 'terbesar', { z: 13, b: 700, c: M }));
    },
    box() {
      const X = x => 4 + x * 17.6, Q = { min: 3, q1: 5, q2: 8, q3: 12, maks: 15 };
      return svg(300, 150, 'Plot kotak bagi data 3, 5, 6, 8, 10, 12, 15: minimum 3, kuartil pertama 5, median 8, kuartil ketiga 12, maksimum 15', `<rect x="${X(5)}" y="38" width="${X(12) - X(5)}" height="42" fill="${H}" fill-opacity=".2" stroke="${H}" stroke-width="2.6"/>` + ln(X(3), 59, X(5), 59, { w: 2.4 }) + ln(X(12), 59, X(15), 59, { w: 2.4 }) + ln(X(3), 48, X(3), 70, { w: 2.4 }) + ln(X(15), 48, X(15), 70, { w: 2.4 }) + ln(X(8), 38, X(8), 80, { c: M, w: 3.4 }) + panah(X(5), 24, X(12), 24, { c: H, dua: 1, w: 2 }) + tk(X(8.5), 16, 'Q₃ − Q₁ = 7', { z: 14, b: 800, c: H }) + gnombor(X(2.4), X(15.8), 98, [3, 5, 8, 12, 15], X) + [[3, 'min'], [5, 'Q₁'], [8, 'median'], [12, 'Q₃'], [15, 'maks']].map(([x, t]) => tk(X(x), 140, t, { z: 14, b: 800, c: x === 8 ? M : H })).join(''));
    },
    pencilan() { // buku teks m/s 224: 10, 11, 11, 14, 18, 20, 21, 21, 25, 40
      const X = x => 12 + (x - 8) * 8.5, D = [10, 11, 11, 14, 18, 20, 21, 21, 25, 40], n = {};
      return svg(300, 156, 'Data dengan pencilan 40: julat 30, tetapi julat antara kuartil hanya 10', D.map(d => { n[d] = (n[d] || 0) + 1; return bul(X(d), 96 - n[d] * 13, 5.5, d === 40 ? M : H, { w: 0 }); }).join('') + gnombor(12, 296, 96, [10, 20, 30, 40], X) + tk(297, 66, 'pencilan', { z: 13, b: 800, c: M, a: 'end' }) + panah(X(10), 44, X(40), 44, { c: M, dua: 1, w: 2 }) + tk(X(25), 36, 'julat = 30 (terlalu besar)', { z: 14, b: 800, c: M }) + panah(X(11), 130, X(21), 130, { c: H, dua: 1, w: 2 }) + kr(X(22), 135, 'julat antara kuartil = 10', { z: 13, b: 800, c: H }) + '');
    },
    jarakMin() { // 2, 4, 6
      const X = x => 30 + x * 34;
      return svg(300, 172, 'Data 2, 4, 6 dengan min 4. Jarak daripada min ialah −2, 0, 2. Kuasa dua 4, 0, 4, puratanya 2.67', ln(X(4), 21, X(4), 84, { c: M, w: 2.6, p: '6 5' }) + tk(X(4), 15, 'min = 4', { z: 14, b: 800, c: M }) + panah(X(4) - 3, 46, X(2) + 9, 46, { c: O, w: 2.2 }) + panah(X(4) + 3, 46, X(6) - 9, 46, { c: O, w: 2.2 }) + tk(X(3) - 2, 38, '−2', { z: 15, b: 800, c: O }) + tk(X(5) + 2, 38, '+2', { z: 15, b: 800, c: O }) + gnombor(40, 292, 84, [1, 2, 3, 4, 5, 6, 7], X) + [2, 4, 6].map(d => bul(X(d), 68, 7.5, H, { w: 0 })).join('') + tk(48, 141, 'σ² =', { z: 16, b: 800 }) + pec(142, 136, '(−2)² + 0² + 2²', '3', 128, { z: 14, b: 800 }) + kr(212, 141, '= 2.67', { z: 16, b: 800, c: H }) + tk(150, 169, 'purata bagi (jarak)²', { z: 12.5, b: 700, c: O }));
    },
    ubahData() {
      const X = x => 74 + x * 17.4, b = (y, n, D, c, t) => kr(2, y - 6, n, { z: 15, b: 800, c }) + ln(X(0), y, 294, y, { w: 1.6 }) + D.map(d => ln(X(d), y - 4, X(d), y + 4, { w: 1.4 }) + bul(X(d), y - 11, 6, c, { w: 0 }) + tk(X(d), y + 18, d, { z: 13 })).join('') + kr(2, y + 12, t, { z: 13, b: 700, c });
      return svg(300, 164, 'Asal 2, 4, 6 julat 4. Tambah 3 menjadi 5, 7, 9 julat masih 4. Darab 2 menjadi 4, 8, 12 julat 8', b(28, 'Asal', [2, 4, 6], G, 'julat 4') + b(82, '+ 3', [5, 7, 9], H, 'julat 4') + b(136, '× 2', [4, 8, 12], M, 'julat 8'));
    },

    // ---------- T4 Bab 9 Kebarangkalian ----------
    duaPeristiwa() {
      const d = (x, y, n) => { const P = { 1: [[0, 0]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]] }[n]; return `<rect x="${x - 26}" y="${y - 26}" width="52" height="52" rx="10" fill="#fffdf8" stroke="${H}" stroke-width="2.6"/>` + P.map(([a, b]) => titik(x + a * 13, y + b * 13, 4.6, H)).join(''); };
      return svg(300, 122, 'Lambung syiling dapat gambar dan baling dadu dapat 5 ditulis sebagai pasangan (G, 5)', bul(44, 40, 27, O, { f: .2, w: 2.6 }) + tk(44, 48, 'G', { z: 22, b: 800, c: O }) + tk(96, 47, '+', { z: 22, b: 800 }) + d(146, 40, 5) + tk(196, 47, '=', { z: 22, b: 800 }) + kt(218, 18, 78, 44, '(G, 5)', M, { z: 20 }) + tk(44, 88, 'syiling', { z: 14, b: 700, c: O }) + tk(146, 88, 'dadu', { z: 14, b: 700, c: H }) + tk(257, 88, 'kesudahan', { z: 14, b: 700, c: M }) + tk(150, 116, 'G = gambar, A = angka', { z: 13 }));
    },
    ruangJadual() {
      const X = i => 50 + i * 41, s = ['G', 'A'].map((h, j) => tk(22, 62 + j * 38, h, { z: 18, b: 800, c: O }) + [1, 2, 3, 4, 5, 6].map(n => { const k = h === 'G' && n % 2 === 0; return `<rect x="${X(n - 1) - 3}" y="${38 + j * 38}" width="38" height="34" rx="5" fill="${H}" fill-opacity="${k ? .9 : .07}" stroke="${H}" stroke-width="1.4"/>` + tk(X(n - 1) + 16, 60 + j * 38, `${h}, ${n}`, { z: 13, b: 800, c: k ? '#fff' : G }); }).join('')).join('');
      return svg(300, 146, 'Jadual ruang sampel syiling dan dadu: 12 kesudahan. Tiga kesudahan ialah gambar dan nombor genap', [1, 2, 3, 4, 5, 6].map(n => tk(X(n - 1) + 16, 28, n, { z: 15, b: 800, c: H })).join('') + s + tk(150, 137, '2 × 6 = 12 kesudahan', { z: 16, b: 800 }));
    },
    pokokSyiling() {
      const c = (y, t) => tk(250, y + 5, t, { z: 15, b: 800 });
      return svg(300, 156, 'Gambar rajah pokok bagi dua syiling: GG, GA, AG, AA', ln(12, 66, 80, 34) + ln(12, 66, 80, 98) + ln(104, 32, 170, 16) + ln(104, 32, 170, 48) + ln(104, 98, 170, 82) + ln(104, 98, 170, 114) + [[92, 39, 'G', O], [92, 104, 'A', B], [182, 21, 'G', O], [182, 53, 'A', B], [182, 87, 'G', O], [182, 119, 'A', B]].map(([x, y, t, k]) => tk(x, y, t, { z: 17, b: 800, c: k })).join('') + [16, 48, 82, 114].map(y => panah(198, y, 224, y, { h: 6, w: 1.6 })).join('') + c(16, 'GG') + c(48, 'GA') + c(82, 'AG') + c(114, 'AA') + tk(150, 149, 'S = {GG, GA, AG, AA}', { z: 16, b: 800, c: H }));
    },
    skala01() {
      const X = x => 24 + x * 252;
      return svg(300, 142, 'Skala kebarangkalian dari 0 mustahil hingga 1 pasti. P(A) 0.3 dan P(A′) 0.7 berjumlah 1', ln(X(0), 26, X(1), 26, { w: 4, c: H }) + [[0, '0', 'mustahil'], [.5, '0.5', 'sama peluang'], [1, '1', 'pasti']].map(([v, a, b]) => titik(X(v), 26, 6.5, H) + tk(X(v), 14, a, { z: 15, b: 800 }) + tk(v ? v === 1 ? 278 : X(v) : 30, 48, b, { z: 13, b: 700 })).join('') + `<rect x="${X(0)}" y="72" width="${252 * .3}" height="32" fill="${M}" fill-opacity=".28" stroke="${M}"/><rect x="${X(.3)}" y="72" width="${252 * .7}" height="32" fill="${H}" fill-opacity=".2" stroke="${H}"/>` + tk(X(.15), 93, '0.3', { z: 16, b: 800, c: M }) + tk(X(.65), 93, '0.7', { z: 16, b: 800, c: H }) + tk(X(.15), 124, 'P(A)', { z: 15, b: 800, c: M }) + tk(X(.65), 124, 'P(A′) = 1 − 0.3', { z: 15, b: 800, c: H }));
    },
    takBersandar() {
      return svg(300, 140, 'Peluang gambar satu perdua, peluang nombor 6 satu perenam. Darab menjadi satu per dua belas', kt(4, 4, 120, 68, '', O) + tk(64, 24, 'Syiling: G', { z: 15, b: 800, c: O }) + pec(64, 50, '1', '2', 18, { z: 14, b: 800, c: O }) + tk(150, 46, '×', { z: 22, b: 800 }) + kt(176, 4, 120, 68, '', H) + tk(236, 24, 'Dadu: 6', { z: 15, b: 800, c: H }) + pec(236, 50, '1', '6', 18, { z: 14, b: 800, c: H }) + tk(100, 108, 'P(G dan 6) =', { z: 16, b: 800 }) + pec(172, 103, '1', '12', 26, { z: 16, b: 800, c: M }) + tk(150, 137, 'syiling tidak mengubah dadu', { z: 12.5, b: 700 }));
    },
    bersandarBeg() {
      const beg = (x, W, t) => g(`M${x + 14} 14H${x + 96}M${x + 20} 14C${x - 14} 100 ${x + 4} 104 ${x + 18} 106H${x + 92}C${x + 106} 104 ${x + 124} 100 ${x + 90} 14`, { w: 2.2 }) + W.map(([a, b, c]) => bul(x + a, b, 11, c, { f: .85, w: 0 })).join('') + tk(x + 55, 128, t, { z: 13, b: 700 });
      return svg(300, 172, 'Mula: 3 merah 2 biru. Selepas satu merah diambil tanpa pulangkan: 2 merah 2 biru', beg(8, [[30, 90, M], [55, 90, M], [80, 90, M], [42, 66, B], [68, 66, B]], 'pilihan pertama') + panah(134, 60, 166, 60, { w: 2.4 }) + beg(178, [[30, 90, M], [55, 90, M], [42, 66, B], [68, 66, B]], 'pilihan kedua') + tk(38, 158, 'P(M) =', { z: 15, b: 800, c: M }) + pec(80, 153, '3', '5', 18, { z: 15, b: 800, c: M }) + tk(212, 158, 'P(M) =', { z: 15, b: 800, c: M }) + pec(254, 153, '2', '4', 18, { z: 15, b: 800, c: M }));
    },
    ptree() {
      const p = (x, y, a, b, c = G) => pec(x, y, a, b, 14, { z: 13, b: 800, c });
      return svg(300, 206, 'Gambar rajah pokok beg 3 merah 2 biru tanpa pemulangan. Merah dan merah: 3/5 darab 2/4 sama dengan 3/10', ln(8, 92, 74, 48) + ln(8, 92, 74, 138) + ln(100, 44, 168, 22) + ln(100, 44, 168, 70) + ln(100, 138, 168, 116) + ln(100, 138, 168, 164) + p(32, 56, '3', '5', M) + p(32, 134, '2', '5', B) + p(130, 18, '2', '4', M) + p(130, 78, '2', '4', B) + p(130, 112, '3', '4', M) + p(130, 174, '1', '4', B) + [[88, 50, 'M', M], [88, 144, 'B', B], [180, 27, 'M', M], [180, 75, 'B', B], [180, 121, 'M', M], [180, 169, 'B', B]].map(([x, y, t, c]) => tk(x, y, t, { z: 17, b: 800, c })).join('')
        + [[21, '3', '10', 'MM'], [69, '3', '10', 'MB'], [115, '3', '10', 'BM'], [163, '1', '10', 'BB']].map(([y, a, b, n]) => kr(202, y + 6, n + ' =', { z: 14, b: 800 }) + pec(256, y + 1, a, b, 22, { z: 13, b: 800, c: H })).join('') + tk(150, 203, 'Jumlah semua cabang = 1', { z: 13, b: 700 }));
    },
    danAtau() {
      return svg(300, 128, 'dan: darab. atau: tambah', kt(4, 4, 140, 72, ['dan', '×'], H, { z: 18, z2: 28, j: 30 }) + kt(156, 4, 140, 72, ['atau', '+'], O, { z: 18, z2: 28, j: 30 }) + tk(74, 98, 'P(A) × P(B)', { z: 14, b: 800, c: H }) + tk(74, 118, 'kedua-dua berlaku', { z: 13 }) + tk(226, 98, 'P(A) + P(B)', { z: 14, b: 800, c: O }) + tk(226, 118, 'salah satu berlaku', { z: 13 }));
    },
    pilihRumus() {
      const s = (x, w, a, b, c) => kt(x, 142, w, 44, [a, b], c, { z: 12.5, j: 17, c2: G });
      return svg(300, 192, 'Jika dan: tanya adakah dipulangkan. Jika atau: tanya bolehkah serentak', kt(28, 4, 92, 34, '"dan"', H, { z: 16 }) + kt(180, 4, 92, 34, '"atau"', O, { z: 16 }) + panah(74, 40, 74, 58, { h: 7 }) + panah(226, 40, 226, 58, { h: 7 }) + kt(8, 60, 132, 34, 'Dipulangkan?', H, { z: 14 }) + kt(160, 60, 132, 34, 'Boleh serentak?', O, { z: 14 }) + [[50, 34, 'Ya', H], [98, 114, 'Tidak', H], [202, 186, 'Tidak', O], [250, 264, 'Ya', O]].map(([a, b, t, c]) => panah(a, 96, b, 138, { h: 7, c }) + tk((a + b) / 2 + (a > b ? -17 : 24) + (t === 'Tidak' && a > b ? -4 : 0), 121, t, { z: 13, b: 800, c })).join('') + s(2, 68, 'P(A)', '× P(B)', H) + s(76, 70, 'ubah nilai', 'kedua', H) + s(152, 66, 'P(A)', '+ P(B)', O) + s(224, 74, 'tolak', 'P(A ∩ B)', O));
    },
    jumlahSatu() { // Amin 0.8, Bala 0.7
      const X = x => 8 + x * 284, S = [[0, .56, 'kedua-dua', '0.56', H], [.56, .24, 'A', '0.24', O], [.8, .14, 'B', '0.14', B], [.94, .06, '', '', M]];
      return svg(300, 130, 'Bar berjumlah 1: kedua-dua lulus 0.56, Amin sahaja 0.24, Bala sahaja 0.14, tiada yang lulus 0.06. Sekurang-kurangnya satu 0.94', S.map(([a, w, t, n, c]) => `<rect x="${r1(X(a))}" y="40" width="${r1(w * 284)}" height="40" fill="${c}" fill-opacity="${c === M ? .8 : .2}" stroke="${c}"/>` + (n ? tk(X(a + w / 2), 58, n, { z: 14, b: 800, c }) + tk(X(a + w / 2), 74, t, { z: 12, b: 700 }) : '')).join('') + g(`M${X(0)} 34v-8H${r1(X(.94))}v8`, { c: H, w: 2 }) + tk(X(.47), 18, 'sekurang-kurangnya satu = 0.94', { z: 14, b: 800, c: H }) + panah(X(.97), 100, X(.97), 84, { c: M, h: 7 }) + tk(292, 116, 'tiada langsung = 0.06', { z: 14, b: 800, c: M, a: 'end' }) + kr(8, 116, 'jumlah = 1', { z: 14, b: 800 }));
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
      const D = [['S', 'Khusus', 'telefon baharu', M], ['M', 'Boleh diukur', 'RM1 800', O], ['A', 'Boleh dicapai', 'simpan RM150 sebulan', H], ['R', 'Realistik', 'lebihan RM200 sebulan', B], ['T', 'Tempoh masa', '12 bulan', '#6a3d9a']];
      return svg(300, 182, 'Contoh SMART: telefon baharu, RM1 800, simpan RM150 sebulan, lebihan RM200 sebulan, dalam 12 bulan', D.map(([a, b, c, k], i) => { const y = 4 + i * 35; return `<rect x="4" y="${y}" width="30" height="30" rx="7" fill="${k}" stroke="none"/>` + tk(19, y + 21, a, { z: 17, b: 800, c: '#fff' }) + kr(42, y + 20, b, { z: 13.5, b: 800, c: k }) + kr(142, y + 20, c, { z: 13.5, b: 600 }); }).join(''));
    },
    duitMasuk() {
      return svg(300, 126, 'Pendapatan aktif seperti gaji, elaun, komisen perlu bekerja. Pendapatan pasif seperti sewa, dividen, faedah tidak perlu bekerja setiap hari', kt(4, 4, 140, 84, ['Aktif', 'gaji, upah,', 'elaun, komisen'], H, { z: 17, z2: 13.5, b2: 600, c2: G, j: 21 }) + kt(156, 4, 140, 84, ['Pasif', 'sewa diterima,', 'dividen, faedah'], O, { z: 17, z2: 13.5, b2: 600, c2: G, j: 21 }) + tk(74, 112, 'hasil bekerja', { z: 14, b: 800, c: H }) + tk(226, 112, 'duit datang sendiri', { z: 14, b: 800, c: O }));
    },
    duitKeluar() {
      const b = (x, H2, c) => H2.map((h, i) => `<rect x="${x + i * 38}" y="${70 - h}" width="28" height="${h}" rx="3" fill="${c}" fill-opacity=".75" stroke="none"/>`).join('') + ln(x - 8, 70, x + 112, 70, { w: 1.6 });
      return svg(300, 146, 'Perbelanjaan tetap sama setiap bulan. Perbelanjaan tidak tetap berubah setiap bulan', b(20, [34, 34, 34], M) + b(172, [22, 42, 30], B) + tk(72, 16, 'Tetap', { z: 16, b: 800, c: M }) + tk(224, 16, 'Tidak tetap', { z: 16, b: 800, c: B }) + [20, 172].map(x => ['Jan', 'Feb', 'Mac'].map((b, i) => tk(x + 14 + i * 38, 87, b, { z: 12.5 })).join('')).join('') + tk(72, 112, 'sama setiap bulan', { z: 13, b: 700, c: M }) + tk(224, 112, 'berubah-ubah', { z: 13, b: 700, c: B }) + tk(72, 132, 'ansuran, sewa', { z: 13 }) + tk(224, 132, 'makanan, petrol', { z: 13 }));
    },
    aliranBar() { // 4 500; 2 100, 1 500, 450
      const X = v => 8 + v * 284 / 4500, S = [[0, 2100, 'tetap', '2 100', M], [2100, 1500, 'tidak tetap', '1 500', B], [3600, 450, '', '', O], [4050, 450, '', '', H]];
      return svg(300, 162, 'Pendapatan RM4 500. Tolak tetap 2 100, tidak tetap 1 500 dan simpanan 450, baki lebihan RM450', `<rect x="8" y="22" width="284" height="28" rx="4" fill="${H}" fill-opacity=".18" stroke="${H}"/>` + tk(150, 41, 'RM4 500', { z: 16, b: 800, c: H }) + kr(8, 15, 'Duit masuk', { z: 13, b: 800, c: H }) + kr(8, 72, 'Duit keluar', { z: 13, b: 800, c: M }) + S.map(([a, w, t, n, c]) => `<rect x="${r1(X(a))}" y="78" width="${r1(w * 284 / 4500)}" height="36" fill="${c}" fill-opacity="${c === H ? .8 : .22}" stroke="${c}"/>` + (n ? tk(X(a + w / 2), 94, n, { z: 14, b: 800, c }) + tk(X(a + w / 2), 109, t, { z: 12 }) : '')).join('') + ln(X(3825), 114, X(3825) - 14, 126, { c: O, w: 1.6 }) + tk(X(3825) - 18, 134, 'simpanan 450', { z: 13, b: 800, c: O, a: 'end' }) + ln(X(4275), 114, X(4275), 142, { c: H, w: 1.6 }) + tk(292, 156, 'lebihan 450', { z: 13, b: 800, c: H, a: 'end' }));
    },
    tanggaSimpan() {
      const X = i => 40 + i * 17.4, Y = i => 122 - i * 8.2; let d = `M${X(0)} ${Y(0)}`; for (let i = 1; i <= 12; i++) d += `V${r1(Y(i))}H${r1(X(i))}`;
      return svg(300, 164, 'Simpan RM150 setiap bulan, selepas 12 bulan cukup RM1 800', g(d + `V${Y(0)}Z`, { f: H, fo: .2, c: H, w: 2 }) + panah(40, 122, 296, 122, { h: 7 }) + [1, 6, 12].map(i => tk(X(i) - 9, 139, i, { z: 13 })).join('') + tk(278, 139, 'bulan', { z: 12.5 }) + kr(46, 44, '+ RM150', { z: 14, b: 800, c: O }) + kr(46, 60, 'setiap bulan', { z: 13, b: 700, c: O }) + tk(X(12) - 40, 18, 'RM1 800', { z: 16, b: 800, c: M, a: 'end' }) + panah(X(12) - 36, 13, X(12) - 12, 21, { c: M, h: 7 }) + tk(150, 160, 'RM1 800 ÷ 12 = RM150', { z: 15, b: 800 }));
    },
  };
  window.NOTA_RAJAH = Object.assign(window.NOTA_RAJAH || {}, R);
})();
