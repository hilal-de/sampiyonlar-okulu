/* Görsel yardımcılar: her fonksiyon HTML ya da SVG metni döndürür. */
const R = {
  int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  sec: d => d[Math.floor(Math.random() * d.length)],
  karistir: d => { d = d.slice(); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; },
  al: (d, n) => R.karistir(d).slice(0, n)
};
const RENK = { mavi: '#1f6fd6', kirmizi: '#d93a2b', sari: '#ffc928', yesil: '#2f8f3f', koyu: '#17263b', gri: '#8694a6', acik: '#e8eef5', turuncu: '#f0761b' };

/* Sayıların okunuşu (1000'e kadar) */
const BIR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
const ON = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
function oku(n) {
  if (n === 0) return 'sıfır';
  if (n === 1000) return 'bin';
  const y = Math.floor(n / 100), o = Math.floor(n / 10) % 10, b = n % 10;
  return [(y > 1 ? BIR[y] + ' ' : '') + (y ? 'yüz' : ''), ON[o], BIR[b]].filter(Boolean).join(' ');
}
const buyukHarf = s => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);

/* Sayılara gelen ekler: son okunan hece belirler */
function sonKelime(n) { return oku(n).split(' ').pop(); }
const EK_I = { 'sıfır': 'ı', bir: 'i', iki: 'yi', 'üç': 'ü', 'dört': 'ü', 'beş': 'i', 'altı': 'yı', yedi: 'yi', sekiz: 'i', dokuz: 'u', on: 'u', yirmi: 'yi', otuz: 'u', 'kırk': 'ı', elli: 'yi', 'altmış': 'ı', 'yetmiş': 'i', seksen: 'i', doksan: 'ı', 'yüz': 'ü', bin: 'i' };
const ekI = n => n + '\u2019' + EK_I[sonKelime(n)];                                    // 5'i
const EK_E = { 'sıfır': 'a', bir: 'e', iki: 'ye', 'üç': 'e', 'dört': 'e', 'beş': 'e', 'altı': 'ya', yedi: 'ye', sekiz: 'e', dokuz: 'a', on: 'a', yirmi: 'ye', otuz: 'a', 'kırk': 'a', elli: 'ye', 'altmış': 'a', 'yetmiş': 'e', seksen: 'e', doksan: 'a', 'yüz': 'e', bin: 'e' };
const ekE = n => n + '\u2019' + EK_E[sonKelime(n)];                                    // 5'e
const kalinMi = n => /[aıou][^aeıioöuü]*$/.test(sonKelime(n));
const sertMi = n => /[çfhkpsşt]$/.test(sonKelime(n));
const ekDen = n => n + '\u2019' + (sertMi(n) ? 't' : 'd') + (kalinMi(n) ? 'an' : 'en'); // 5'ten
const EK_IN = Object.fromEntries(Object.entries(EK_I).map(([k, v]) => [k, (v.length > 1 ? 'n' + v[1] : v) + 'n']));
const ekIn = n => n + '\u2019' + EK_IN[sonKelime(n)];                                  // 5'in
const EK_ER = { bir: 'er', iki: 'şer', 'üç': 'er', 'dört': 'er', 'beş': 'er', 'altı': 'şar', yedi: 'şer', sekiz: 'er', dokuz: 'ar', on: 'ar', yirmi: 'şer', 'yüz': 'er' };
const ekEr = n => n + '\u2019' + EK_ER[sonKelime(n)];                                  // 5'er

const svg = (w, h, ic, ek = '') => `<svg viewBox="0 0 ${w} ${h}" style="--w:${w}px" role="img" ${ek}>${ic}</svg>`;
const yaz = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.b || 16}" font-weight="${o.k || 700}" fill="${o.r || RENK.koyu}" text-anchor="${o.h || 'middle'}" ${o.d ? `dominant-baseline="${o.d}"` : ''}>${t}</text>`;
const miniTop = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r / 10})"><circle r="10" fill="#fff" stroke="${RENK.koyu}" stroke-width="1.4"/><path d="M0-4.2 4 -1.3 2.5 3.4h-5L-4-1.3z" fill="${RENK.koyu}"/><path d="M0-4.2V-9.6M4-1.3 9-3M2.5 3.4 5.6 7.9M-2.5 3.4-5.6 7.9M-4-1.3-9-3" stroke="${RENK.koyu}" stroke-width="1.4"/></g>`;

const G = {
  /* Onluk taban blokları */
  bloklar(n, o = {}) {
    const y = Math.floor(n / 100), t = Math.floor(n / 10) % 10, b = n % 10;
    return G.blokSay(n === 1000 ? 10 : y, n === 1000 ? 0 : t, b, o);
  },
  blokSay(y, t, b) {
    const u = 6, P = 10 * u; let x = 2, ic = '', H = P + 14;
    const kare = (X, Y, w, h, r, k) => { let s = `<rect x="${X}" y="${Y}" width="${w * u}" height="${h * u}" fill="${r}" stroke="${k}" stroke-width="1"/>`, d = ''; for (let i = 1; i < w; i++) d += `M${X + i * u} ${Y}v${h * u}`; for (let i = 1; i < h; i++) d += `M${X} ${Y + i * u}h${w * u}`; return s + (d ? `<path d="${d}" stroke="${k}" stroke-width=".7" opacity=".55"/>` : ''); };
    const satir = y > 5 ? 2 : 1; H = satir * (P + 6) + 8;
    for (let i = 0; i < y; i++) ic += kare(x + (i % 5) * (P + 5), 4 + Math.floor(i / 5) * (P + 6), 10, 10, '#8fc0f5', '#1a56a8');
    if (y) x += Math.min(y, 5) * (P + 5) + 8;
    for (let i = 0; i < t; i++) ic += kare(x + i * (u + 5), 4, 1, 10, '#ffd866', '#a87400');
    if (t) x += t * (u + 5) + 8;
    for (let i = 0; i < b; i++) ic += `<rect x="${x + (i % 2) * 13}" y="${4 + (4 - Math.floor(i / 2)) * 12.3}" width="9.5" height="9.5" rx="1" fill="#f28a7d" stroke="#a02416"/>`;
    if (b) x += (b > 1 ? 26 : 13) + 2;
    return svg(Math.max(x, 40), H, ic, `aria-label="onluk taban blokları"`);
  },
  basamak(n, o = {}) {
    const h = String(n).padStart(3, ' ').split('');
    return `<table class="bsm"><tr><th class="y">Yüzler</th><th class="o">Onlar</th><th class="b">Birler</th></tr><tr>${h.map((c, i) => `<td class="${o.vurgu === i ? 'v' : ''}">${o.gizle === i ? '?' : c}</td>`).join('')}</tr></table>`;
  },
  dogru(a, b, adim, o = {}) {           // sayı doğrusu
    const W = 560, x0 = 28, x1 = W - 28, X = v => x0 + (v - a) / (b - a) * (x1 - x0), H = (o.ok ? 104 : 70), y = H - 34;
    let s = `<path d="M8 ${y}H${W - 8}" stroke="${RENK.koyu}" stroke-width="3" stroke-linecap="round"/><path d="M${W - 14} ${y - 6}l8 6-8 6" fill="none" stroke="${RENK.koyu}" stroke-width="3"/>`;
    for (let v = a, i = 0; v <= b + 1e-9; v += adim, i++) {
      const e = !o.etiket || o.etiket(v, i), g = (o.gizle || []).includes(v);
      s += `<path d="M${X(v)} ${y - (e ? 9 : 6)}v${e ? 18 : 12}" stroke="${RENK.koyu}" stroke-width="2.4"/>`;
      if (e) s += g ? `<rect x="${X(v) - 18}" y="${y + 11}" width="36" height="23" rx="6" fill="#fff" stroke="${RENK.kirmizi}" stroke-width="2"/>` + yaz(X(v), y + 28, '?', { r: RENK.kirmizi, b: 17 }) : yaz(X(v), y + 28, o.yazi ? o.yazi(v, i) : v, { b: o.punto || 15 });
    }
    (o.nokta || []).forEach(v => s += o.sade ? `<circle cx="${X(v)}" cy="${y}" r="8" fill="${RENK.kirmizi}" stroke="#fff" stroke-width="2"/>` : miniTop(X(v), y - 14, 11));
    (o.ok || []).forEach(([p, q, t]) => { const xa = X(p), xb = X(q), m = (xa + xb) / 2, h = Math.min(46, 18 + Math.abs(xb - xa) * .22); s += `<path d="M${xa} ${y - 10}Q${m} ${y - 10 - h * 1.5} ${xb} ${y - 11}" fill="none" stroke="${RENK.kirmizi}" stroke-width="3" /><circle cx="${xb}" cy="${y - 11}" r="4.5" fill="${RENK.kirmizi}"/>` + (t ? yaz(m, y - 16 - h * .75, t, { r: RENK.kirmizi, b: 15 }) : ''); });
    return svg(W, H, s, 'aria-label="sayı doğrusu"');
  },
  saat(h, m, o = {}) {
    const c = 110, P = (a, r) => [c + r * Math.sin(a * Math.PI / 180), c - r * Math.cos(a * Math.PI / 180)];
    const rom = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    let s = `<circle cx="${c}" cy="${c}" r="104" fill="${RENK.koyu}"/><circle cx="${c}" cy="${c}" r="95" fill="#fff"/>`;
    if (o.dilim) { const [a, b] = o.dilim, p = P(a * 6, 88), q = P(b * 6, 88); s += b - a >= 60 ? `<circle cx="${c}" cy="${c}" r="88" fill="#ffe9a8"/>` : `<path d="M${c} ${c}L${p}A88 88 0 ${b - a > 30 ? 1 : 0} 1 ${q}Z" fill="#ffe9a8"/>`; }
    for (let i = 0; i < 60; i++) { const [a, b] = P(i * 6, 92), [d, e] = P(i * 6, i % 5 ? 86 : 81); s += `<path d="M${a} ${b}L${d} ${e}" stroke="${RENK.koyu}" stroke-width="${i % 5 ? 1.3 : 3}"/>`; }
    for (let i = 0; i < 12; i++) { const [a, b] = P(i * 30, o.dakika ? 62 : 67); s += yaz(a, b + 7, o.roma ? rom[i] : (i || 12), { b: o.roma ? 15 : 20, k: 800 }); if (o.dakika) { const [p, q] = P(i * 30, 77); s += yaz(p, q + 3.5, i * 5, { b: 9.5, r: RENK.mavi }); } }
    const ya = m * 6, ak = (h % 12) * 30 + m * .5;
    const kol = (a, r, w, renk, cls, uc) => `<g class="${cls}" transform="rotate(${a} ${c} ${c})">${uc ? `<path d="M${c} ${c - r + 4}V${c - uc}" stroke="${renk}" stroke-width="2.6"/>` : ''}<path d="M${c - w} ${c + 12}L${c - w * .55} ${c - r + 8}L${c} ${c - r}L${c + w * .55} ${c - r + 8}L${c + w} ${c + 12}Z" fill="${renk}"/></g>`;
    if (!o.yelkovansiz) s += kol(ya, o.dakika ? 51 : 56, 5, RENK.mavi, 'yelkovan', 84);
    if (!o.akrepsiz) s += kol(ak, o.dakika ? 36 : 40, 8, RENK.kirmizi, 'akrep');
    if (o.saniye != null) s += `<g class="skol"><path d="M${c} ${c + 14}V26" stroke="#2f8f3f" stroke-width="3"/></g>`;
    s += `<circle cx="${c}" cy="${c}" r="7" fill="${RENK.koyu}"/>`;
    return svg(220, 220, s, `class="saat" aria-label="analog saat"`);
  },
  dijital: (h, m) => `<span class="dij">${String(h).padStart(2, '0')}<i>:</i>${m === '?' ? '??' : String(m).padStart(2, '0')}</span>`,
  kesir: (p, q) => `<span class="ksr"><b>${p}</b><b>${q}</b></span>`,
  pizza(p, q, o = {}) {
    const c = 62, r = 56; let s = `<circle cx="${c}" cy="${c}" r="${r}" fill="#fff" stroke="${RENK.koyu}" stroke-width="3"/>`;
    if (q === 1) s = `<circle cx="${c}" cy="${c}" r="${r}" fill="${p ? RENK.sari : '#fff'}" stroke="${RENK.koyu}" stroke-width="3"/>`;
    else for (let i = 0; i < q; i++) { const a = i / q * 2 * Math.PI, b = (i + 1) / q * 2 * Math.PI; s += `<path d="M${c} ${c}L${c + r * Math.sin(a)} ${c - r * Math.cos(a)}A${r} ${r} 0 ${q < 2 ? 1 : 0} 1 ${c + r * Math.sin(b)} ${c - r * Math.cos(b)}Z" fill="${i < p ? (o.renk || RENK.sari) : '#fff'}" stroke="${RENK.koyu}" stroke-width="2.6" stroke-linejoin="round"/>`; }
    return svg(124, 124, s, 'aria-label="kesir modeli"');
  },
  cubuk(p, q, o = {}) {                  // çubuk ya da saha modeli; o.esit=false ise eş olmayan parçalar
    const W = 260, H = o.saha ? 120 : 62; let x = 3, s = '';
    const g = o.genis || Array(q).fill(1), T = g.reduce((a, b) => a + b, 0);
    g.forEach((v, i) => { const w = (W - 6) * v / T; s += `<rect x="${x}" y="3" width="${w}" height="${H - 6}" fill="${i < p ? (o.renk || '#7db9f5') : '#fff'}" stroke="${RENK.koyu}" stroke-width="2.6"/>`; x += w; });
    return svg(W, H, s, 'aria-label="kesir çubuğu"');
  },
  yuzluk(p) { let s = ''; for (let i = 0; i < 100; i++) s += `<rect x="${3 + (i % 10) * 15}" y="${3 + Math.floor(i / 10) * 15}" width="15" height="15" fill="${i < p ? RENK.sari : '#fff'}" stroke="${RENK.koyu}" stroke-width="1"/>`; return svg(156, 156, s, 'aria-label="yüz eş kare"'); },
  dizi(sat, sut, o = {}) {              // satır x sütun top dizisi
    const a = Math.min(26, 300 / sut), r = a * .4; let s = '';
    for (let i = 0; i < sat; i++) for (let j = 0; j < sut; j++) s += miniTop(a / 2 + j * a + 2, a / 2 + i * a + 2, r);
    return svg(sut * a + 4, sat * a + 4, s, `aria-label="toplardan dizi"`);
  },
  gruplar(g, n, o = {}) {              // g grup, her birinde n top
    const kol = n <= 4 ? 2 : n <= 9 ? 3 : 4, sat = Math.ceil(n / kol), a = 22, w = kol * a + 16, h = sat * a + 16, ps = Math.min(g, w > 90 ? 4 : 5), rows = Math.ceil((g + (o.artan ? 1 : 0)) / ps); let s = '';
    for (let i = 0; i < g; i++) { const X = (i % ps) * (w + 10) + 2, Y = Math.floor(i / ps) * (h + 10) + 2; s += `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="12" fill="#fff6d8" stroke="#b98500" stroke-width="2"/>`; for (let k = 0; k < n; k++) s += miniTop(X + 8 + a / 2 + (k % kol) * a, Y + 8 + a / 2 + Math.floor(k / kol) * a, 9); }
    if (o.artan) { const i = g, X = (i % ps) * (w + 10) + 2, Y = Math.floor(i / ps) * (h + 10) + 2; for (let k = 0; k < o.artan; k++) s += miniTop(X + 8 + a / 2 + (k % kol) * a, Y + 8 + a / 2 + Math.floor(k / kol) * a, 9); }
    return svg(Math.min(g + (o.artan ? 1 : 0), ps) * (w + 10), rows * (h + 10), s, 'aria-label="gruplanmış toplar"');
  },
  serpme(n, o = {}) {                    // dağınık ya da onarlı kümeler
    let s = ''; const W = 400, H = 210;
    if (o.onlu) { const WW = 540; for (let i = 0; i < n; i++) { const k = Math.floor(i / 10), j = i % 10; s += miniTop(12 + (k % 5) * 108 + (j % 5) * 19, 14 + Math.floor(k / 5) * 58 + Math.floor(j / 5) * 20, 9); } return svg(WW, 4 + Math.ceil(n / 50) * 58, s); }
    const N = []; for (let r = 0; r < 9; r++) for (let c = 0; c < 17; c++) N.push([18 + c * 22.6 + R.int(-4, 4), 16 + r * 22 + R.int(-4, 4)]);
    const mx = R.int(120, 280); N.sort((a, b) => Math.hypot(a[0] - mx, (a[1] - 105) * 1.5) - Math.hypot(b[0] - mx, (b[1] - 105) * 1.5));
    N.slice(0, n).forEach(([x, y]) => s += miniTop(x, y, 8)); return svg(W, H, s, 'aria-label="sahaya dağılmış toplar"');
  },
  dikey(a, b, op, o = {}) {             // alt alta işlem
    const u = Math.max(String(a).length, String(b).length, String(o.sonuc ?? '').length, o.hane || 0), hc = s => (Array.isArray(s) ? s : String(s).padStart(u, ' ').split('')).map(c => `<td>${c}</td>`).join('');
    return `<table class="dky">${o.elde ? `<tr class="elde"><td></td>${hc(o.elde)}</tr>` : ''}<tr><td></td>${hc(a)}</tr><tr class="alt"><td>${op}</td>${hc(b)}</tr>${o.ara ? o.ara.map((r, i) => `<tr class="${i === o.ara.length - 1 ? 'alt' : ''}"><td>${i === o.ara.length - 1 ? '+' : ''}</td>${hc(r)}</tr>`).join('') : ''}<tr class="snc"><td></td>${o.sonuc != null ? hc(o.sonuc) : `<td colspan="${u}">?</td>`}</tr></table>`;
  },
  bolme(a, b, bol, kal, adim) {          // bölme çengeli
    return `<div class="blm"><div><b>${a}</b>${(adim || []).map(x => `<b><span class="${x.c ? 'cz' : ''}">${x.t}</span>${x.b ? `<i>${'0'.repeat(x.b)}</i>` : ''}</b>`).join('')}${kal != null ? `<b class="kal">${kal}</b>` : ''}</div><div><b>${b}</b><b>${bol ?? '?'}</b></div></div>`;
  },
  cokgen(k, o = {}) {
    const c = 80, r = 66, off = k % 2 ? 0 : 180 / k; const P = Array.from({ length: k }, (_, i) => { const a = (i * 360 / k + off) * Math.PI / 180, rr = r * (o.egri ? [1, .72, .95, .8, 1, .7, .9, .85][i] : 1); return [c + rr * Math.sin(a), c - rr * Math.cos(a)]; });
    let s = `<path d="M${P.join('L')}Z" fill="${o.renk || '#ffe08a'}" stroke="${RENK.koyu}" stroke-width="4" stroke-linejoin="round"/>`;
    if (o.kose) P.forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${RENK.kirmizi}"/>`);
    if (o.uz) P.forEach((p, i) => { const q = P[(i + 1) % k], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, d = Math.hypot(mx - c, my - c); s += yaz(c + (mx - c) * (d + 26) / d, c + (my - c) * (d + 18) / d + 5, o.uz[i], { b: 15 }); });
    if (o.uz) return svg(240, 200, `<g transform="translate(40 20)">${s}</g>`, `aria-label="${k} kenarlı şekil"`);
    return svg(160, 160, s, `class="${o.uz ? 'genis' : ''}" aria-label="${k} kenarlı şekil"`);
  },
  dortgen(a, b, o = {}) {               // ölçülü dikdörtgen; o.kosegen, o.birim
    const o1 = Math.min(200 / a, 130 / b), w = Math.max(56, o1 * a), h = Math.max(46, o1 * b), X = 58, Y = 26;
    let s = `<rect x="${X}" y="${Y}" width="${w}" height="${h}" fill="${o.renk || '#c9efc4'}" stroke="${RENK.koyu}" stroke-width="4"/>`;
    if (o.kareli) { for (let i = 1; i < a; i++) s += `<path d="M${X + w * i / a} ${Y}v${h}" stroke="#7ea07a"/>`; for (let i = 1; i < b; i++) s += `<path d="M${X} ${Y + h * i / b}h${w}" stroke="#7ea07a"/>`; }
    if (o.kosegen) s += `<path d="M${X} ${Y}L${X + w} ${Y + h}${o.kosegen > 1 ? `M${X + w} ${Y}L${X} ${Y + h}` : ''}" stroke="${RENK.kirmizi}" stroke-width="3.5"/>`;
    const B = o.birim ? ' ' + o.birim : '', e = o.etiket || [a + B, b + B, a + B, b + B];
    if (e[0]) s += yaz(X + w / 2, Y - 9, e[0]); if (e[2]) s += yaz(X + w / 2, Y + h + 21, e[2]); if (e[1]) s += yaz(X + w + 8, Y + h / 2 + 5, e[1], { h: 'start' }); if (e[3]) s += yaz(X - 7, Y + h / 2 + 5, e[3], { h: 'end' });
    return svg(X + w + 66, Y + h + 30, s, 'aria-label="ölçüleri yazılı şekil"');
  },
  cetvel(bas, son, o = {}) {             // cetvel üstünde nesne
    const u = 38, W = 12 * u + 30; let s = `<rect x="${15 + bas * u}" y="12" width="${(son - bas) * u}" height="26" rx="3" fill="${RENK.turuncu}" stroke="${RENK.koyu}" stroke-width="2.4"/>${son - bas > 1 ? `<path d="M${15 + son * u - 26} 12L${15 + son * u} 25L${15 + son * u - 26} 38Z" fill="#ffe3c4" stroke="${RENK.koyu}" stroke-width="2.4" stroke-linejoin="round"/><path d="M${15 + son * u - 9} 20.5L${15 + son * u} 25L${15 + son * u - 9} 29.5Z" fill="${RENK.koyu}"/>` : ''}<rect x="4" y="46" width="${W - 8}" height="50" rx="6" fill="#ffe9a8" stroke="#a87400" stroke-width="2"/>`;
    for (let i = 0; i <= 12; i++) { s += `<path d="M${15 + i * u} 46v18" stroke="${RENK.koyu}" stroke-width="2.2"/>` + yaz(15 + i * u, 84, i, { b: 15 }); if (i < 12) for (let j = 1; j < 10; j++) s += `<path d="M${15 + (i + j / 10) * u} 46v${j === 5 ? 13 : 8}" stroke="${RENK.koyu}" stroke-width="1"/>`; }
    return svg(W, 100, s, 'aria-label="cetvel"');
  },
  terazi(sol, sag, o = {}) {             // sol/sağ: ağırlık yazıları
    const kut = (x, d) => d.map((t, i) => { const w = 54, s = i % 2, r = Math.floor(i / 2); return `<rect x="${x - (d.length > 1 ? 56 : 27) + s * 57}" y="${66 - r * 30}" width="${w}" height="28" rx="6" fill="${/k/.test(t) || !/g/.test(t) ? '#8fc0f5' : '#ffd866'}" stroke="${RENK.koyu}" stroke-width="2"/>` + yaz(x - (d.length > 1 ? 29 : 0) + s * 57, 85 - r * 30, t, { b: 14 }); }).join('');
    const eg = o.egim || 0;
    return svg(360, 170, `<path d="M180 165V60M130 165h100" stroke="${RENK.koyu}" stroke-width="8" stroke-linecap="round"/><path d="M90 ${112 + eg * 14}L270 ${112 - eg * 14}" stroke="${RENK.koyu}" stroke-width="7" stroke-linecap="round"/><g transform="translate(0 ${eg * 14})"><path d="M28 95h124l-14 17H42z" fill="${RENK.gri}"/>${kut(90, sol)}</g><g transform="translate(0 ${-eg * 14})"><path d="M208 95h124l-14 17h-96z" fill="${RENK.gri}"/>${kut(270, sag)}</g>`, 'aria-label="eşit kollu terazi"');
  },
  surahi(l, o = {}) {                     // dereceli kap; l litre, max kap
    const M = o.max || 5, H = 150, y = v => 164 - v / M * 130; let s = `<path d="M22 14H118L112 168H28Z" fill="#fff" stroke="${RENK.koyu}" stroke-width="4" stroke-linejoin="round"/><path d="M${26.5 + (l ? 0 : 0)} ${y(l)}H${113.5}L112 166H28Z" fill="#7cc4f5"/>`;
    for (let i = 1; i <= M; i++) s += `<path d="M${88} ${y(i)}h24" stroke="${RENK.koyu}" stroke-width="2.4"/>` + (o.yazi === false ? '' : yaz(84, y(i) + 5, i + ' L', { b: 13, h: 'end' }));
    return svg(140, 176, s, 'aria-label="dereceli kap"');
  },
  kap(yazi, ad, boy = 1) {              // boy < 1: ince uzun, 1: geniş (ikisinde de su miktarı aynı)
    const [w, h, su] = boy < 1 ? [36, 112, 96] : [96, 74, 36], X = 60 - w / 2, Y = 118 - h;
    return `<figure class="kap">${svg(120, 122, `<rect x="${X}" y="${118 - su}" width="${w}" height="${su}" fill="#7cc4f5"/><path d="M${X} ${Y}V118H${X + w}V${Y}" fill="none" stroke="${RENK.koyu}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`)}<figcaption>${ad}<b>${yazi}</b></figcaption></figure>`;
  },
  para(d, o = {}) {                       // d: ['200','50','1','50k'...]
    const K = { 200: '#c58ad6', 100: '#8fb3e8', 50: '#f2a05e', 20: '#8ecf94', 10: '#ef8f8f', 5: '#d9bd8a' };
    return `<div class="paralar">${d.map(v => /k$/.test(v) ? `<span class="mdn kr"><b>${v.slice(0, -1)}</b>kuruş</span>` : v === '1' ? `<span class="mdn"><b>1</b>lira</span>` : `<span class="kgt" style="background:${K[v]}"><b>${v}</b><i>TL</i></span>`).join('')}</div>`;
  },
  cetele(n) { let s = ''; const w = 46; for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), k = i % 5, X = g * w + 8; s += k < 4 ? `<path d="M${X + k * 8} 5v26" />` : `<path d="M${X - 5} 27L${X + 30} 9"/>`; } return `<svg class="ctl" viewBox="0 0 ${Math.max(1, Math.ceil(n / 5)) * w} 36" style="--w:${Math.max(1, Math.ceil(n / 5)) * w}px" role="img" aria-label="çetele"><g stroke="${RENK.koyu}" stroke-width="3.4" stroke-linecap="round">${s}</g></svg>`; },
  tablo(bas, sat) { return `<table class="tbl">${bas.some(Boolean) ? `<tr>${bas.map(b => `<th>${b}</th>`).join('')}</tr>` : ''}${sat.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`; },
  sekilGrafik(baslik, veri, k = 1, birim = 'gol', im = 'top') {   // yatay şekil grafiği, her şekil k tane
    const sat = veri.map(([a, v]) => `<tr><th>${a}</th><td>${Array(v / k).fill(0).map(() => svg(24, 24, im === 'top' ? miniTop(12, 12, 10.5) : im === 'yildiz' ? `<path d="M12 2l3 6.6 7 .8-5.2 4.8 1.4 7L12 17.7 5.8 21.2l1.4-7L2 9.4l7-.8z" fill="${RENK.sari}" stroke="${RENK.koyu}" stroke-width="1.4"/>` : `<rect x="3" y="3" width="18" height="18" rx="3" fill="${RENK.mavi}"/>`)).join('')}</td></tr>`).join('');
    return `<figure class="grf"><figcaption>${baslik}</figcaption><table class="skl">${sat}</table><p>Her ${im === 'top' ? 'top' : im === 'yildiz' ? 'yıldız' : 'kare'} <b>${k} ${birim}</b> gösterir.</p></figure>`;
  },
  sutun(baslik, veri, o = {}) {            // nesne/sütun grafiği: kareli
    const mx = o.max || Math.max(...veri.map(v => v[1])) + 1, u = Math.min(22, 200 / mx), bw = 74, X = 40, H = mx * u; let s = '';
    for (let i = 0; i <= mx; i++) if (u > 13 || i % 2 === 0) s += `<path d="M${X} ${10 + H - i * u}h${veri.length * bw}" stroke="#d5dde7" stroke-width="1"/>` + yaz(X - 8, 15 + H - i * u, i * (o.k || 1), { b: 13, h: 'end', k: 600 });
    veri.forEach(([a, v], i) => { const cx = X + i * bw + bw / 2; if (o.nokta) for (let j = 0; j < v; j++) s += `<circle cx="${cx}" cy="${10 + H - (j + .5) * u}" r="${u * .4}" fill="${RENK.mavi}"/>`; else for (let j = 0; j < v; j++) s += `<rect x="${cx - 19}" y="${10 + H - (j + 1) * u + 1}" width="38" height="${u - 2}" rx="2" fill="${RENK.mavi}"/>`; s += yaz(cx, 32 + H, a, { b: 14 }); });
    s += `<path d="M${X} ${10 + H}h${veri.length * bw}" stroke="${RENK.koyu}" stroke-width="2.6"/>`;
    return `<figure class="grf"><figcaption>${baslik}</figcaption>${svg(X + veri.length * bw + 6, H + 42, s)}${o.not ? `<p>${o.not}</p>` : ''}</figure>`;
  },
  nokta(baslik, veri, o = {}) {              // nokta grafiği: sayı doğrusu üzerinde
    const mx = Math.max(...veri.map(v => v[1])), u = 22, bw = Math.min(veri.some(v => String(v[0]).length > 4) ? 88 : 64, 420 / veri.length), H = mx * u + 6; let s = `<path d="M6 ${H + 6}h${veri.length * bw + 8}" stroke="${RENK.koyu}" stroke-width="3" stroke-linecap="round"/>`;
    veri.forEach(([a, v], i) => { const cx = 10 + i * bw + bw / 2; s += `<path d="M${cx} ${H + 1}v10" stroke="${RENK.koyu}" stroke-width="2"/>` + yaz(cx, H + 30, a, { b: 15 }); for (let j = 0; j < v; j++) s += `<circle cx="${cx}" cy="${H - 7 - j * u}" r="8.5" fill="${RENK.mavi}"/>`; });
    return `<figure class="grf"><figcaption>${baslik}</figcaption>${svg(veri.length * bw + 20, H + 38, s)}<p>${o.alt || ''}</p></figure>`;
  },
  simetriSekil(ad, dogrular = []) {           // ad: kare,dikdortgen,daire,ucgen...
    const S = { kare: '<rect x="30" y="30" width="100" height="100"', dikdortgen: '<rect x="15" y="45" width="130" height="70"', daire: '<circle cx="80" cy="80" r="56"', ucgen: '<path d="M80 24L136 124H24Z"', kalp: '<path d="M80 134C20 92 22 34 56 34 72 34 80 50 80 56 80 50 88 34 104 34 138 34 140 92 80 134Z"', ok: '<path d="M80 22L130 76H102V136H58V76H30Z"', kelebek: '<path d="M80 60C60 14 14 24 24 62 28 80 50 82 60 82 36 88 34 124 56 128 72 130 80 106 80 98 80 106 88 130 104 128 126 124 124 88 100 82 110 82 132 80 136 62 146 24 100 14 80 60Z"', simsek: '<path d="M92 18L36 90H74L62 142 124 66H84Z"', paralel: '<path d="M50 44H146L110 116H14Z"', bayrak: '<path d="M34 20V140H44V88H130L112 54 130 20Z"' };
    const D = { dikey: 'M80 6V154', yatay: 'M6 80H154', cap1: 'M16 16L144 144', cap2: 'M144 16L16 144' }, D2 = { cap1: ad === 'dikdortgen' ? 'M3 38.5L157 121.5' : D.cap1, cap2: ad === 'dikdortgen' ? 'M157 38.5L3 121.5' : D.cap2 };
    return svg(160, 160, S[ad] + ` fill="#ffd0c4" stroke="${RENK.koyu}" stroke-width="4" stroke-linejoin="round"/>` + dogrular.map(d => `<path d="${D2[d] || D[d]}" stroke="${RENK.mavi}" stroke-width="4" stroke-dasharray="9 7"/>`).join(''), 'aria-label="şekil"');
  },
  cisim: (ad) => `<img class="cisim" src="img/cisim_${ad}.webp" alt="" width="190" height="190">`,
  kart: (...s) => `<div class="kartlar">${s.map(x => `<div>${/<(svg|div|small|br|img|p)|class=/.test(x) ? x : `<span>${x}</span>`}</div>`).join('')}</div>`,
  yan: (...s) => `<div class="yan">${s.join('')}</div>`
};
/* Simgeler ve dinleme düğmesi */
const kacis = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const IK = {
  zil: '<path d="M6 17V11a6 6 0 0 1 12 0v6zM4 17h16M10.5 20h3"/>', davul: '<ellipse cx="12" cy="8" rx="8" ry="3"/><path d="M4 8v8c0 1.700 3.600 3 8 3s8-1.300 8-3V8M4 8l4 10M20 8l-4 10M12 11v8"/>', ozet: '<path d="M6 3h9l4 4v14H6zM9 9h6M9 13h7M9 17h5"/>',
  stad: '<path d="M3 11l9-7 9 7v9H3zM9.5 20v-6h5v6"/>', lig: '<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.5 5M17 6h3c0 3-1 5-3.5 5M12 15v4M8 20h8"/>', calis: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', forma: '<path d="M8 4l-5 3 2 5 3-1v9h8v-9l3 1 2-5-5-3c-1 2-7 2-8 0z"/>', rapor: '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',
  ses: '<path d="M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>', sessiz: '<path d="M4 10v4h4l5 4V6L8 10zM17 9.5l5 5M22 9.5l-5 5"/>', oku: '<path d="M4 5h16v11h-9l-4 4v-4H4zM8 9h8M8 12h5"/>', kapat: '<path d="M6 6l12 12M18 6L6 18"/>', geri: '<path d="M14 5l-7 7 7 7"/>', ileri: '<path d="M9 5l7 7-7 7"/>', kilit: '<path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>', tik: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', ampul: '<path d="M9 18h6M10 21h4M8 14.5a6 6 0 1 1 8 0c-.7.7-1 1.5-1 2.5H9c0-1-.3-1.800-1-2.5z"/>'
};
const ik = (n, b = 24) => `<svg class="ik" viewBox="0 0 24 24" width="${b}" height="${b}" aria-hidden="true">${IK[n]}</svg>`;
const soyleD = t => `<button type="button" class="hop" data-is="soyle:${kacis(t)}" aria-label="Dinle" title="Dinle">${ik('ses', 26)}</button>`;
