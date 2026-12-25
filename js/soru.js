/* Soru araçları: her tür kendi alanını çizer; { al() → cevap | null, dogru(c), temizle(), goster() } döndürür. */
const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(a)) k === 'html' ? e.innerHTML = v : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v !== false && v != null && e.setAttribute(k, v === true ? '' : v); e.append(...c.filter(x => x != null)); return e; };
const ayniMi = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const ARAC = {
  secim(q, kap, gonder) {
    const metin = q.o.map(o => o.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').trim()), uzun = q.uzun || metin.some(o => o.length > (q.o.length === 3 ? 16 : 26)), orta = metin.some(o => o.length > 5), simge = metin.every(o => /^(&\w+;|.)$/.test(o) && !/\d/.test(o));
    const gorsel = q.o.some(o => /<svg|paralar|ksr|dij|class="em"/.test(o));
    const d = q.o.map((o, i) => el('button', { type: 'button', class: 'sik', html: `<kbd>${'ABCDE'[i]}</kbd><span>${o}</span>`, onclick: () => gonder(i) }));
    kap.append(el('div', { class: `siklar ${uzun ? 'uzun' : ''} ${gorsel ? 'resimli' : ''} ${orta ? 'orta' : ''} ${simge ? 'simge' : ''} n${q.o.length}` }, ...d));
    return { dogru: c => c === q.d, temizle() { }, isaretle: (c, iyi) => { d[c].classList.add(iyi ? 'iyi' : 'kotu'); if (!iyi) d[c].disabled = true; }, goster: () => { d[q.d].classList.add('iyi'); d.forEach(b => b.disabled = true); }, tus: k => { const i = 'abcde'.indexOf(k.toLowerCase()); if (d[i] && !d[i].disabled) d[i].click(); } };
  },
  sayi(q, kap, gonder) {
    const n = q.d.length, v = Array(n).fill(''); let f = 0;
    const kutu = v.map((_, i) => el('button', { type: 'button', class: 'kutu', 'aria-label': q.alan ? q.alan[i] : 'Cevap', onclick: () => { f = i; ciz(); } }));
    const alan = el('div', { class: `alanlar ${q.kesir ? 'kesir' : ''} ${q.saat ? 'saatli' : ''}` });
    kutu.forEach((k, i) => { alan.append(el('label', {}, q.alan ? el('small', {}, q.alan[i]) : null, k, q.birim ? el('em', {}, q.birim) : null)); if (q.saat && !i) alan.append(el('i', {}, ':')); });
    const ciz = () => { kutu.forEach((k, i) => { k.textContent = v[i]; k.classList.toggle('sec', i === f); }); };
    const bas = c => { if (c === 'sil') { if (!v[f] && f > 0) f--; v[f] = v[f].slice(0, -1); } else if (v[f].length < (q.saat ? 2 : 4)) { v[f] += c; if (q.saat && f === 0 && (v[0].length === 2 || +c > 2)) f = 1; } ciz(); };
    const pad = el('div', { class: 'pad' }, ...['1', '2', '3', '4', '5', '6', '7', '8', '9', 'sil', '0', 'tamam'].map(c => el('button', { type: 'button', class: c.length > 1 ? c : '', 'aria-label': c === 'sil' ? 'Sil' : c === 'tamam' ? 'Şut çek' : c, html: c === 'sil' ? '<svg viewBox="0 0 24 24" width="26"><path d="M9 5h11v14H9l-6-7zM12 9l5 6M17 9l-5 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>' : c === 'tamam' ? 'Şut!' : c, onclick: () => c === 'tamam' ? dene() : bas(c) })));
    const dene = () => { const b = v.findIndex(x => x === ''); if (b >= 0) { f = b; ciz(); kutu[b].classList.remove('titre'); void kutu[b].offsetWidth; kutu[b].classList.add('titre'); return; } gonder(v.map(Number)); };
    kap.append(el('div', { class: 'sayisal' }, alan, pad)); ciz();
    return { dogru: c => ayniMi(c, q.d), temizle: () => { v.fill(''); f = 0; ciz(); }, isaretle: (_, iyi) => { kutu.forEach(k => k.classList.toggle('iyi', iyi)); }, goster: () => { q.d.forEach((x, i) => v[i] = q.saat ? String(x).padStart(2, '0') : String(x)); f = -1; ciz(); kutu.forEach(k => k.classList.add('dogrusu')); pad.querySelectorAll('button').forEach(b => b.disabled = true); }, kilit: () => pad.querySelectorAll('button').forEach(b => b.disabled = true), tus: k => { if (/^\d$/.test(k)) bas(k); else if (k === 'Backspace') bas('sil'); else if (k === 'Enter') dene(); else if ((k === 'Tab' || k === 'ArrowRight' || k === 'ArrowLeft') && n > 1) { f = (f + 1) % n; ciz(); return true; } } };
  },
  sira(q, kap, gonder) {
    let s = []; const hv = el('div', { class: `havuz ${q.uzun ? 'uzun' : ''}` }), yr = el('ol', { class: `yuva ${q.uzun ? 'uzun' : ''}` });
    const ciz = () => { hv.replaceChildren(...q.o.map((o, i) => el('button', { type: 'button', class: 'fis', disabled: s.includes(i), onclick: () => { s.push(i); ciz(); } }, o))); yr.replaceChildren(...q.o.map((_, k) => el('li', {}, s[k] != null ? el('button', { type: 'button', class: 'fis dolu', onclick: () => { s.splice(k, 1); ciz(); } }, q.o[s[k]]) : ''))); sut.disabled = s.length < q.o.length; };
    const sut = sutDugme(() => gonder(s.map(i => q.o[i])));
    kap.append(el('div', { class: 'siralama' }, yr, hv, sut)); ciz();
    return { dogru: c => ayniMi(c, q.d), temizle: () => { s = []; ciz(); }, isaretle() { }, goster: () => { s = q.d.map(x => q.o.indexOf(x)); ciz(); yr.classList.add('iyi'); kilitle(kap); }, tus: k => { if (k === 'Enter' && !sut.disabled) sut.click(); else if (k === 'Backspace') { s.pop(); ciz(); } } };
  },
  esle(q, kap, gonder) {
    const n = q.c.length, p = Array(n).fill(null); let a = null; const L = [], S = [];
    const ciz = () => { L.forEach((b, i) => { b.dataset.e = p[i] == null ? '' : i + 1; b.classList.toggle('sec', a === i); }); S.forEach((b, j) => { const i = p.indexOf(j); b.dataset.e = i < 0 ? '' : i + 1; }); sut.disabled = p.includes(null); };
    q.c.forEach((c, i) => L.push(el('button', { type: 'button', class: 'es', html: c[0], onclick: () => { a = i; p[i] = null; ciz(); } })));
    q.k.forEach((k, j) => S.push(el('button', { type: 'button', class: 'es yazi', onclick: () => { const v = p.indexOf(j); if (v >= 0) p[v] = null; if (a == null) a = p.indexOf(null); if (a >= 0) p[a] = j; a = p.indexOf(null); if (a < 0) a = null; ciz(); }, html: String(q.c[k][1]) })));
    const sut = sutDugme(() => gonder(p.map(j => q.k[j])));
    kap.append(el('div', { class: 'esleme' }, el('div', {}, ...L), el('div', {}, ...S)), sut); a = 0; ciz();
    return { dogru: c => c.every((x, i) => x === i), temizle: () => { p.forEach((j, i) => { if (q.k[j] !== i) p[i] = null; }); a = p.indexOf(null); ciz(); }, isaretle() { }, goster: () => { q.k.forEach((k, j) => p[k] = j); a = null; ciz(); kilitle(kap); }, tus: k => { if (k === 'Enter' && !sut.disabled) sut.click(); } };
  },
  /* Ögeleri kutulara ayırma: tıkla-yerleştir, sürükle-bırak ya da öge seçip 1, 2, 3 tuşu */
  grup(q, kap, gonder) {
    const n = q.o.length, p = Array(n).fill(-1); let gec = [], a = 0, bitti = false;
    const O = q.o.map((o, i) => el('button', { type: 'button', class: 'gog', html: o, onclick: () => { if (O[i].dataset.s) { delete O[i].dataset.s; return; } if (p[i] >= 0) { p[i] = -1; } a = i; ciz(); } }));
    const hv = el('div', { class: 'ghavuz' }), kt = q.kutu.map((k, j) => el('div', { class: 'gkutu', onclick: e => { if (e.target.closest('.gog') || bitti) return; koy(a, j); } }, el('button', { type: 'button', class: 'gbas', html: `<i>${j + 1}</i>${k}` }), el('div', { class: 'gic' })));
    const koy = (i, j) => { if (i == null || i < 0) return; p[i] = j; gec = gec.filter(v => v !== i); gec.push(i); a = p.indexOf(-1); ciz(); };
    const ciz = () => { hv.replaceChildren(...O.filter((_, i) => p[i] < 0)); kt.forEach((k, j) => k.lastChild.replaceChildren(...O.filter((_, i) => p[i] === j))); O.forEach((b, i) => b.classList.toggle('sec', i === a && p[i] < 0)); if (document.activeElement === document.body && !matchMedia('(pointer:coarse)').matches) O[a]?.focus({ preventScroll: true }); hv.classList.toggle('bos-h', !p.includes(-1)); sut.disabled = p.includes(-1); };
    O.forEach((b, i) => b.addEventListener('pointerdown', e => {
      if (bitti || b.disabled) return; const x0 = e.clientX, y0 = e.clientY; let g = null;
      const oy = v => { if (!g && Math.hypot(v.clientX - x0, v.clientY - y0) < 7) return; if (!g) { const r = b.getBoundingClientRect(); g = b.cloneNode(true); g.className = 'gog ucan'; g.style.width = r.width + 'px'; document.body.append(g); b.classList.add('gitti'); } g.style.transform = `translate(${v.clientX - g.offsetWidth / 2}px,${v.clientY - g.offsetHeight / 2}px)`; const u = document.elementFromPoint(v.clientX, v.clientY)?.closest('.gkutu'); kt.forEach(k => k.classList.toggle('ustte', k === u)); };
      const son = v => { removeEventListener('pointermove', oy); removeEventListener('pointerup', son); removeEventListener('pointercancel', son); kt.forEach(k => k.classList.remove('ustte')); b.classList.remove('gitti'); if (!g) return; g.remove(); if (v.type !== 'pointerup') return; const j = kt.indexOf(document.elementFromPoint(v.clientX, v.clientY)?.closest('.gkutu')); b.dataset.s = 1; setTimeout(() => delete b.dataset.s, 60); if (j >= 0) koy(i, j); else { p[i] = -1; a = i; ciz(); } };
      addEventListener('pointermove', oy); addEventListener('pointerup', son); addEventListener('pointercancel', son);
    }));
    const sut = sutDugme(() => gonder(p.slice()));
    kap.append(el('div', { class: 'gruplama n' + q.kutu.length }, el('p', { class: 'yonerge' }, matchMedia('(pointer:coarse)').matches ? 'Ögeyi kutusuna sürükle ya da önce ögeye, sonra kutuya dokun.' : 'Ögeyi kutusuna sürükle. İstersen kutunun numarasına da basabilirsin.'), hv, el('div', { class: 'gkutular' }, ...kt), sut)); ciz();
    return { dogru: c => ayniMi(c, q.d), temizle: () => { p.forEach((j, i) => { if (j !== q.d[i]) p[i] = -1; }); gec = gec.filter(i => p[i] >= 0); a = p.indexOf(-1); ciz(); }, isaretle() { }, kilit: () => { bitti = true; }, goster: () => { bitti = true; q.d.forEach((j, i) => { O[i].classList.toggle('duzeldi', p[i] !== j); p[i] = j; }); a = -1; ciz(); kilitle(kap); }, tus: k => { if (k === 'Enter' && !sut.disabled) sut.click(); else if (/^[1-9]$/.test(k) && +k <= kt.length) koy(a, k - 1); else if (k === 'Backspace' && gec.length) { a = gec.pop(); p[a] = -1; ciz(); } } };
  },
  /* Cümledeki sözcüklere dokunup işaretleme */
  isaret(q, kap, gonder) {
    const sec = new Set(), H = q.m.map((m, i) => el('button', { type: 'button', class: 'soz', 'aria-pressed': 'false', html: m, onclick: () => { sec.has(i) ? sec.delete(i) : sec.add(i); ciz(); } }));
    const ciz = () => { H.forEach((b, i) => { b.setAttribute('aria-pressed', sec.has(i)); }); sut.disabled = !sec.size; };
    const sut = sutDugme(() => gonder([...sec].sort((a, b) => a - b)));
    kap.append(el('div', { class: 'isaretle' }, el('div', { class: 'cumle' }, ...H), sut)); ciz();
    return { dogru: c => ayniMi(c, q.d), temizle: () => { sec.forEach(i => { if (!q.d.includes(i)) sec.delete(i); }); ciz(); }, isaretle() { }, goster: () => { sec.clear(); q.d.forEach(i => sec.add(i)); ciz(); kilitle(kap); }, tus: k => { if (k === 'Enter' && !sut.disabled) sut.click(); } };
  },
  /* Harfleri sırayla dizme; klavyeden de yazılır */
  harf(q, kap, gonder) {
    const D = [...q.d], n = q.d.replace(/ /g, '').length; let s = [];
    const yr = el('div', { class: 'hyuva' }), hv = el('div', { class: 'hhavuz' });
    const ciz = () => { let k = 0; yr.replaceChildren(...D.map(c => c === ' ' ? el('i', {}) : (j => el('button', { type: 'button', class: s[j] != null ? 'dolu' : '', 'aria-label': s[j] != null ? q.h[s[j]] + ' harfini geri al' : 'boş kutu', onclick: () => { s.length = Math.min(s.length, j); ciz(); } }, s[j] != null ? q.h[s[j]] : ''))(k++))); hv.replaceChildren(...q.h.map((h, i) => el('button', { type: 'button', disabled: s.includes(i), onclick: () => { if (s.length < n) { s.push(i); ciz(); } } }, h))); sut.disabled = s.length < n; };
    const sut = sutDugme(() => gonder(s.map(i => q.h[i]).join('')));
    kap.append(el('div', { class: 'harfler', ...(q.dil ? { lang: q.dil } : {}) }, yr, hv, sut)); ciz();
    const tus = k => { if (k === 'Enter') { if (!sut.disabled) sut.click(); } else if (k === 'Backspace') { s.pop(); ciz(); } else { const c = k.toLocaleLowerCase(q.dil || 'tr'), c2 = k.toLowerCase(), i = q.h.findIndex((h, j) => (h === c || h === c2) && !s.includes(j)); if (i >= 0 && s.length < n) { s.push(i); ciz(); } } }; tus.harf = true;
    return { dogru: c => c === q.d.replace(/ /g, ''), temizle: () => { const d = q.d.replace(/ /g, ''); let k = 0; while (k < s.length && q.h[s[k]] === d[k]) k++; s.length = k; ciz(); }, isaretle: (_, iyi) => yr.classList.toggle('iyi', iyi), goster: () => { s = []; for (const c of q.d.replace(/ /g, '')) s.push(q.h.findIndex((h, j) => h === c && !s.includes(j))); ciz(); yr.classList.add('iyi'); kilitle(kap); }, tus };
  },
  izgara(q, kap, gonder) {
    const sec = new Set(), dolu = new Set(q.dolu || []), N = q.sut * q.sat, sim = q.tur === 'simetri';
    const h = Array.from({ length: N }, (_, i) => el('button', { type: 'button', class: dolu.has(i) ? 'dolu' : '', disabled: dolu.has(i), 'aria-label': `${i % q.sut + 1}. sütun ${Math.floor(i / q.sut) + 1}. satır`, onclick: () => { sec.has(i) ? sec.delete(i) : sec.add(i); h[i].classList.toggle('sec', sec.has(i)); sut.disabled = !sec.size; } }));
    let fare = false; kap.addEventListener('pointerdown', () => fare = true);
    const sut = sutDugme(() => gonder([...sec].sort((a, b) => a - b))); sut.disabled = true;
    kap.append(el('div', { class: `izgara ${sim ? 'simetri ' + q.eksen : 'kesirli'}`, style: `--s:${q.sut};--r:${q.sat}` }, ...h), sut);
    const yaz = d => { h.forEach((b, i) => { b.classList.toggle('sec', d.includes(i)); }); };
    return { dogru: c => sim ? ayniMi(c, q.d) : c.length === q.d, temizle: () => { }, isaretle() { }, goster: () => { yaz(sim ? q.d : Array.from({ length: q.d }, (_, i) => i)); kilitle(kap); }, tus: k => { const i = h.indexOf(document.activeElement); if (/^Arrow/.test(k)) { const s = q.sut, y = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: s, ArrowUp: -s }[k]; let j = i < 0 ? h.findIndex(b => !b.disabled) : i + y; while (i >= 0 && h[j]?.disabled) j += y; fare = false; if (h[j] && (i < 0 || Math.abs(y) > 1 || Math.floor(j / s) === Math.floor(i / s))) h[j].focus(); return true; } if (k === 'Enter') { if (i >= 0 && !fare) h[i].click(); else if (!sut.disabled) sut.click(); } } };
  },
  saat(q, kap, gonder) {
    let t = 0; const yz = el('div', { class: 'saatyuz' }), adim = q.adim;
    const ciz = () => { t = (t + 720) % 720; yz.innerHTML = G.saat(Math.floor(t / 60) || 12, t % 60, { dakika: adim < 30 }); };
    const dg = (y, d, ad) => el('button', { type: 'button', 'aria-label': ad, onclick: () => { t += d; ciz(); } }, y);
    let tut = null, son = 0, bir = 0, tabanS = 0; const uz = e => { const r = yz.getBoundingClientRect(); return Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) / r.width; }, aci = e => { const r = yz.getBoundingClientRect(), a = Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180 / Math.PI; return (a + 360) % 360; }, fark = (a, b) => Math.abs((a - b + 540) % 360 - 180);
    yz.addEventListener('pointerdown', e => { if (yz.dataset.k) return; const a = aci(e); e.preventDefault(); const y = fark(a, (t % 60) * 6), k = fark(a, t / 2); tut = Math.abs(y - k) < 24 ? (uz(e) > .2 ? 'y' : 'a') : y < k ? 'y' : 'a'; son = a; tabanS = t - t % 60; bir = tut === 'y' ? (t % 60) * 6 : t / 2; yz.setPointerCapture(e.pointerId); });
    /* dönüş birikerek ölçülür: yelkovan 12’yi geçince akrep de ilerler */
    yz.addEventListener('pointermove', e => { if (!tut) return; const a = aci(e); let d = a - son; if (d > 180) d -= 360; if (d < -180) d += 360; son = a; bir += d; if (tut === 'y') { const s = tabanS + Math.round(bir / 6 / adim) * adim; if (s !== t) { t = s; ciz(); tabanS += t - s; } } else { const s = Math.round((bir - (t % 60) / 2) / 30) * 60 + t % 60; if (s !== t) { t = s; ciz(); } } });
    yz.addEventListener('pointerup', () => tut = null); yz.addEventListener('pointercancel', () => tut = null);
    const sut = sutDugme(() => gonder([Math.floor(t / 60) || 12, t % 60]));
    kap.append(el('div', { class: 'saatkur' }, yz, el('div', { class: 'ayar' }, el('div', { class: 'a' }, el('b', {}, 'Akrep (saat)'), el('span', {}, dg('−', -60, 'Akrebi geri al'), dg('+', 60, 'Akrebi ileri al'))), el('div', { class: 'y' }, el('b', {}, 'Yelkovan (dakika)'), el('span', {}, dg('−', -adim, 'Yelkovanı geri al'), dg('+', adim, 'Yelkovanı ileri al'))), el('p', {}, 'Kolları tutup çevirebilirsin.'), sut))); ciz();
    return { dogru: c => c[0] === q.d[0] && c[1] === q.d[1], temizle() { }, isaretle() { }, goster: () => { t = q.d[0] * 60 + q.d[1]; ciz(); yz.dataset.k = 1; kilitle(kap); }, tus: k => { if (k === 'Enter') sut.click(); else if (k === 'ArrowUp') { t += 60; ciz(); return true; } else if (k === 'ArrowDown') { t -= 60; ciz(); return true; } else if (k === 'ArrowRight') { t += adim; ciz(); return true; } else if (k === 'ArrowLeft') { t -= adim; ciz(); return true; } } };
  },
  bloklar(q, kap, gonder) {
    const v = [0, 0, 0], AD = ['Yüzlük', 'Onluk', 'Birlik'], g = el('div', { class: 'blokalan' }), sy = AD.map(() => el('output', {}, '0'));
    const ciz = () => { g.innerHTML = v.some(Boolean) ? G.blokSay(...v) : '<p>Artı düğmesine basarak blok ekle.</p>'; sy.forEach((s, i) => s.textContent = v[i]); sut.disabled = !v.some(Boolean); };
    const deg = (i, d) => { v[i] = Math.max(0, Math.min(9, v[i] + d)); ciz(); };
    const sut = sutDugme(() => gonder(v.slice()));
    kap.append(g, el('div', { class: 'blokdugme' }, ...AD.map((a, i) => el('div', { class: 'b' + i }, el('b', {}, a), el('span', {}, el('button', { type: 'button', 'aria-label': a + ' çıkar', onclick: () => deg(i, -1) }, '−'), sy[i], el('button', { type: 'button', 'aria-label': a + ' ekle', onclick: () => deg(i, 1) }, '+'))))), sut); ciz();
    return { dogru: c => c[0] * 100 + c[1] * 10 + c[2] === q.d, temizle() { }, isaretle() { }, goster: () => { const c = cozumBas(q.d); v[0] = c.y; v[1] = c.o; v[2] = c.b; ciz(); kilitle(kap); }, tus: k => { if (k === 'Enter' && !sut.disabled) sut.click(); } };
  },
  para(q, kap, gonder) {
    let v = [], ipuc = false; const ks = el('div', { class: 'kasa' }), tp = el('p', { class: 'toplam' });
    const ciz = () => { ks.replaceChildren(...(v.length ? v.map((x, i) => el('button', { type: 'button', 'aria-label': x + ' lirayı geri al', html: G.para([String(x)]), onclick: () => { v.splice(i, 1); ciz(); } })) : [el('span', {}, 'Kasa boş. Aşağıdan para seç.')])); tp.textContent = ipuc ? `Kasada ${v.reduce((a, b) => a + b, 0)} TL var` : ''; sut.disabled = !v.length; };
    const sut = sutDugme(() => gonder(v.slice()));
    kap.append(ks, tp, el('div', { class: 'cuzdan' }, ...[200, 100, 50, 20, 10, 5, 1].filter(x => x <= q.d || x <= 50).map(x => el('button', { type: 'button', 'aria-label': x + ' lira ekle', html: G.para([String(x)]), onclick: () => { if (v.length < 14) { v.push(x); v.sort((a, b) => b - a); ciz(); } else tp.textContent = 'Kasa doldu. Küçük paraları geri al, yerine büyük para koy.'; } }))), sut); ciz();
    return { dogru: c => c.reduce((a, b) => a + b, 0) === q.d, temizle: () => { ipuc = true; ciz(); }, isaretle() { }, goster: () => { v = []; let r = q.d; for (const b of [200, 100, 50, 20, 10, 5, 1]) while (r >= b) { v.push(b); r -= b; } ipuc = true; ciz(); kilitle(kap); }, tus: k => { if (k === 'Enter' && !sut.disabled) sut.click(); } };
  },
  grafik(q, kap, gonder) {
    const v = q.ad.map(() => 0), H = q.ad.map((_, i) => Array.from({ length: q.max }, (_, j) => el('button', { type: 'button', 'aria-label': `${q.ad[i]}: ${j + 1}`, onclick: () => { v[i] = v[i] === j + 1 ? j : j + 1; ciz(); } })));
    const ciz = () => { H.forEach((s, i) => s.forEach((b, j) => b.classList.toggle('sec', j < v[i]))); sut.disabled = !v.some(Boolean); };
    const sut = sutDugme(() => gonder(v.slice()));
    kap.append(el('div', { class: `grafkur ${q.nokta ? 'nokta' : ''}`, style: `--n:${q.ad.length}` }, el('div', { class: 'eks' }, ...Array.from({ length: q.max }, (_, j) => el('span', {}, String(q.max - j)))), ...H.map((s, i) => el('div', { class: 'stn' }, ...s.slice().reverse(), el('b', {}, q.ad[i])))), sut); ciz();
    return { dogru: c => ayniMi(c, q.d), temizle() { }, isaretle() { }, goster: () => { q.d.forEach((x, i) => v[i] = x); ciz(); kilitle(kap); }, tus: k => { if (k === 'Enter' && !sut.disabled) sut.click(); } };
  }
};
const sutDugme = f => el('button', { type: 'button', class: 'dgm sut', onclick: f }, 'Şut!');
const kilitle = k => { k.querySelectorAll('button').forEach(b => b.disabled = true); if (k.matches('.cevap')) k.classList.add('bitti'); };

/* Ekrandaki yazıyı seslendirmeye uygun düz metne çevirir */
const OKK = { 1: 'birde', 2: 'ikide', 3: 'üçte', 4: 'dörtte', 5: 'beşte', 6: 'altıda', 7: 'yedide', 8: 'sekizde', 9: 'dokuzda', 10: 'onda', 11: 'on birde', 12: 'on ikide', 100: 'yüzde' };
const duzMetin = h => String(h).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<table[\s\S]*?<\/table>/g, ' ').replace(/<span class="ksr"><b>(\d+)<\/b><b>(\d+)<\/b><\/span>/g, (_, p, q) => ` ${OKK[q] || q + ' bölü'} ${oku(+p)} `).replace(/<span class="bos"><\/span>|<i class="yer"[^>]*><\/i>/g, ' boşluk ').replace(/ ↔ /g, ', ').replace(/<br>|<\/li>|<\/p>/g, '. ').replace(/<[^>]+>/g, '').replace(/&gt;/g, ' büyüktür ').replace(/&lt;/g, ' küçüktür ').replace(/&nbsp;/g, ' ').replace(/ × /g, ' çarpı ').replace(/ ÷ /g, ' bölü ').replace(/ − /g, ' eksi ').replace(/ \+ /g, ' artı ').replace(/ = \?/g, ' kaç eder?').replace(/ = /g, ' eşittir ').replace(/\s+/g, ' ').trim();
