/* Bilgi dersleri için ortak kurucular. Her kurucu, her çağrıda yeni bir soru üreten bir işlev döndürür. */
/* Küçük resimler css/resim.css içinde gömülüdür; img yalnızca yer tutar */
const SAYDAM = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const res = (ad, b = 72) => `<img class="em e-${ad}" src="${SAYDAM}" alt="" width="${b}" height="${b}">`;
const BOS = '<span class="bos"></span>';
/* 'inek|İnek' resimli, 'taş' düz yazı demektir */
const ogeAd = x => String(x).split('|').at(-1);
const oge = (x, b = 60) => { const [r, a] = String(x).split('|'); return a === undefined ? x : `<span class="oge">${res(r, b)}<b>${a}</b></span>`; };
/* Şıkların bir bölümü resimliyse resim cevabı ele verir: hepsi yazıya çevrilir */
const esitSik = q => { if (q.t === 'secim') { const n = q.o.filter(o => o.startsWith('<span class="oge">')).length; if (n && n < q.o.length) q.o = q.o.map(o => o.replace(/^<span class="oge"><img[^>]*><b>(.*)<\/b><\/span>$/, '$1')); } return q; };
const _x = (v, ...a) => typeof v === 'function' ? v(...a) : v;
const _ek = x => { const { ip, co, n, ...r } = x || {}; if (typeof r.g === 'function') r.g = r.g(); return r; };
/* Doğru–yanlış: [cümle, 1|0, açıklama] */
const dyB = (L, x = {}) => () => { const [c, d, a] = R.sec(L); return dy(`<small class="tur">Doğru mu, yanlış mı?</small>${c}`, !!d, { ipucu: '', cozum: (d ? '' : 'Bu cümle yanlış. ') + a, ..._ek(x) }); };
/* Seçmeli: [soru, doğru, [yanlışlar], ipucu, çözüm, ek] */
const sbB = (L, y = {}) => { const f = () => { const [s, d, w, ip, co, x] = R.sec(L), k = _ek({ ...y, ...x }); return secim(s, oge(d), w.map(v => oge(v)), { ipucu: ip, cozum: co || `Doğru cevap: <b>${ogeAd(d)}</b>.`, ...k }); }; f.al = (...i) => sbB(i.map(k => L[k]), y); return f; }; /* al(…): derste yalnızca o adımla ilgili sorular */
/* Kümeden soru: {küme adı: [ögeler]}. “Hangisi …” ve “… hangi kümededir?” */
const kumeB = (kat, x) => () => { const A = x.k || Object.keys(kat), a = R.sec(A), d = R.sec(kat[a]), w = Object.keys(kat).filter(k => k !== a).flatMap(k => kat[k]).filter(v => !kat[a].includes(v)); return secim(x.s(a), oge(d), R.al(w, 3).map(v => oge(v)), { ipucu: _x(x.ip, a, d), cozum: x.co ? _x(x.co, a, ogeAd(d)) : `<b>${ogeAd(d)}</b>: ${a}.`, ..._ek({ g: x.g }) }); };
const neB = (kat, x) => () => { const A = Object.keys(kat), a = R.sec(x.k || A), d = R.sec(kat[a]), [r, ad] = String(d).split('|'); return secim(x.s(ad === undefined ? d : ad), a, R.al(A.filter(k => k !== a && !kat[k].includes(d)), 3), { ...(ad !== undefined && !x.resimsiz ? { g: res(r, 130) } : {}), ...(A.length < 5 ? { sabit: A } : {}), ipucu: _x(x.ip, a, ogeAd(d)), cozum: x.co ? _x(x.co, a, ogeAd(d)) : `<b>${ogeAd(d)}</b>: ${a}.`, ..._ek({ g: x.g }) }); };
/* Gruplama: ögeler doğru kutulara taşınır */
const grB = (s, kat, x) => () => { const enc = (globalThis.innerWidth || 1366) < 700 ? 6 : 7, A = R.al(x.k || Object.keys(kat), x.kutu || 9), sec = A.map(a => [R.sec(kat[a]), a]), kalan = R.karistir(A.flatMap(a => kat[a].map(v => [v, a])).filter(([v]) => !sec.some(q => q[0] === v))).slice(0, Math.max(0, Math.min(enc, x.n || 6) - sec.length)), L = R.karistir([...sec, ...kalan]), K = Object.keys(kat).filter(a => A.includes(a)); return { t: 'grup', s, kutu: K, o: L.map(q => oge(q[0], 48)), d: L.map(q => K.indexOf(q[1])), ipucu: x.ip, cozum: x.co || K.map(a => `<b>${a}:</b> ${L.filter(q => q[1] === a).map(q => ogeAd(q[0])).join(', ')}.`).join('<br>') }; };
/* Eşleştirme: [[sol, sağ]] listesinden n çift */
const esB = (s, L, x = {}) => () => { const c = [], n = Math.min(x.n || 4, (globalThis.innerWidth || 1366) < 700 ? 4 : 9); for (const v of R.karistir(L)) if (c.length < n && !c.some(q => q[0] === v[0] || q[1] === v[1])) c.push(v); return esle(s, c.map(v => [oge(v[0], 56), v[1]]), { ipucu: x.ip || `Birini birlikte yapalım: <b>${ogeAd(c[0][0])}</b> → ${String(c[0][1]).replace(/([^.!?>])$/, '$1.')}<br>Şimdi kalanlara bak.`, cozum: x.co || c.map(v => `<b>${ogeAd(v[0])}</b>: ${v[1]}`).join('<br>'), ..._ek({ g: x.g }) }); };
/* Sıralama: [soru, [adımlar], ipucu, çözüm] */
const siB = L => () => { const [s, a, ip, co] = R.sec(L); return sira(s, a, { uzun: a.some(v => v.length > 14) ? 1 : 0, ipucu: ip, cozum: co || a.map((v, i) => `${i + 1}. ${v}`).join('<br>') }); };
/* Cümlede işaretleme: söz dizisi ve doğru sözlerin sırası */
const isB = L => () => { const [s, m, d, ip, co] = R.sec(L), W = Array.isArray(m) ? m : m.split(' '); return { t: 'isaret', s, m: W, d: Array.isArray(d) ? d : W.map((w, i) => d(w, i) ? i : -1).filter(i => i >= 0), ipucu: ip, cozum: co }; };
/* Harfleri dizme */
const harf = (s, d, x) => ({ t: 'harf', s, d, h: R.karistir([...d.replace(/ /g, ''), ...(x.fazla || '')]), ...x });
/* Konu ekler; özet ilk ders olur */
const B = k => { k.ders.forEach(d => { if (d.dene) { const f = d.dene; d.dene = () => esitSik(f()); } }); k.sor = k.sor.map(z => z.map(f => () => esitSik(f()))); const o = k.oz; k.ders.unshift({ b: 'Konu özeti', ozet: 1, m: `<ul class="ozl">${o.m.map(x => `<li>${x}</li>`).join('')}</ul><div class="orn"><small>Örnek</small><p>${o.o}</p></div>`, g: o.g }); k.sinif ||= 3; KONULAR.push(k); };
/* Resim sırası: ['tohum|Tohum', …]; ok varsa aralarına ok çizer */
const serit = (L, ok, b = 74) => `<div class="serid">${L.map((x, i) => (i && ok ? '<i>→</i>' : '') + oge(x, b)).join('')}</div>`;
/* Tekrar kartları: ders → [ön yüz, arka yüz] */
const KART = {};
/* Bilgi derslerinin çizimleri */
const CIZ = {
  kaplar: () => { const k = (x, ic, ad) => `<g transform="translate(${x} 0)"><path d="M8 12v88q0 10 10 10h64q10 0 10-10V12" fill="#f4fbff" stroke="#17263b" stroke-width="3"/><path d="M10 40h80v60q0 8-8 8H18q-8 0-8-8z" fill="#a9d8f5"/>${ic}<text x="50" y="132" text-anchor="middle" font-size="15" font-weight="800" fill="#17263b">${ad}</text></g>`; const kum = '<path d="M10 90q20-8 40-3t40-2v15q0 8-8 8H18q-8 0-8-8z" fill="#c79a5b"/>'; let t = ''; for (let i = 0; i < 9; i++) t += `<rect x="${14 + i * 8}" y="${35 + i % 3 * 2}" width="7" height="4" rx="1" fill="#8a5a2b" transform="rotate(${i * 37 % 40 - 20} ${17 + i * 8} 37)"/>`; return `<svg viewBox="0 0 230 140" style="--w:300px" width="300">${k(5, kum, 'Dinlendirme')}${k(125, t + kum, 'Yüzdürme')}</svg>`; }
};
