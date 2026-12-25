/* İlerleme kaydı: önce bu cihazda, hesap varsa cihazlar arasında da saklanır. */
const ANAHTAR = 'matematik-ligi-1';
const BOS_KAYIT = () => ({ v: 2, brans: 'mat', kartlar: {}, kartgun: {}, ad: '', no: 10, renk: 'siyah', renk2: 'beyaz', desen: 'cubuklu', sort: 'siyah', krampon: 'siyah', bas: '', goz: '', boyun: '', top: 'klasik', stat: 'gunduz', gol: 'yazi', tus: 'tik', jeton: 0, kazanc: 0, sahip: ['duz', 'cubuklu', 'klasik'], k: {}, olgu: {}, gun: {}, isinma: '', kupa: {}, ses: true, oku: false, basladi: false, oturum: null, ts: 0 });
/* Eski kayıt: ilerleme kalır, takım kartalın siyah beyaz formasını giyer */
const goc = s => s.v >= 2 ? s : { ...s, v: 2, renk: 'siyah', renk2: 'beyaz', desen: 'cubuklu', sahip: [...new Set([...(s.sahip || []), 'cubuklu'])], oturum: s.oturum?.tur === 'ders' && s.oturum.i ? { ...s.oturum, i: s.oturum.i + 1 } : s.oturum };
let S = BOS_KAYIT(), bulut = null, bulutBekle = null, bulutHazir = false;
const gunAd = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const gunEkle = n => { const d = new Date(); d.setDate(d.getDate() + n); return gunAd(d); };
const kon = id => S.k[id] || (S.k[id] = { a: 0, y: 0, m: 0, g: 0, s: 0, b: 0, t: '', z: 1, son: '' }); // a:antrenman y:yıldız m:maç g:ilk vuruşta doğru s:soru b:tekrar kutusu t:tekrar günü z:zorluk
function birlestir(a, b) {
  const [y, e] = (a.ts || 0) >= (b.ts || 0) ? [a, b] : [b, a], r = { ...BOS_KAYIT(), ...e, ...y };
  r.k = { ...e.k }; for (const [id, v] of Object.entries(y.k || {})) { const o = r.k[id]; r.k[id] = o && o.s > v.s ? { ...o, y: Math.max(o.y, v.y), a: Math.max(o.a, v.a) } : { ...v, y: Math.max(v.y, o?.y || 0), a: Math.max(v.a, o?.a || 0) }; }
  r.olgu = { ...e.olgu, ...y.olgu }; r.kartlar = { ...e.kartlar, ...y.kartlar }; r.kartgun = { ...e.kartgun, ...y.kartgun }; r.kupa = { ...e.kupa, ...y.kupa }; r.sahip = [...new Set([...(e.sahip || []), ...(y.sahip || [])])]; r.kazanc = Math.max(a.kazanc || 0, b.kazanc || 0);
  r.gun = { ...e.gun }; for (const [g, v] of Object.entries(y.gun || {})) if (!r.gun[g] || r.gun[g].s < v.s) r.gun[g] = v;
  r.basladi = a.basladi || b.basladi; return r;
}
function yerelOku() { try { const t = localStorage.getItem(ANAHTAR); if (t) S = { ...BOS_KAYIT(), ...goc(JSON.parse(t)) }; } catch { } }
function kaydet() {
  S.ts = Date.now(); try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch { }
  if (bulut && bulutHazir) { clearTimeout(bulutBekle); bulutBekle = setTimeout(bulutaYaz, 2500); }
}
let yaziyor = false;
async function bulutaYaz() { if (yaziyor) { bulutBekle = setTimeout(bulutaYaz, 1500); return; } yaziyor = true; try { const { oturum, yarim, ...d } = S; await bulut.set(JSON.parse(JSON.stringify(d))); } catch { } yaziyor = false; }
async function bulutBagla(yenile) {
  try {
    if (!self.claude?.use) return; const [db, us] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !us) return;
    const id = await us.id(); if (!id) return; bulut = db.doc(`data/users/${id}/ilerleme`);
    const s = await bulut.get(); if (s.metadata?.fromCache && !s.exists) return;
    if (s.exists) { const o = S.oturum, y = S.yarim, m = birlestir(S, goc(JSON.parse(JSON.stringify(s.data())))); const degisti = JSON.stringify({ ...m, oturum: 0 }) !== JSON.stringify({ ...S, oturum: 0 }); S = m; S.oturum = o; S.yarim = y; if (degisti) yenile(); }
    bulutHazir = true; if (S.basladi) kaydet();
  } catch { }
}
document.addEventListener('visibilitychange', () => { if (document.hidden && bulut && bulutHazir && bulutBekle) { clearTimeout(bulutBekle); bulutaYaz(); } });
/* İlerlemeyi başka cihaza taşıma: kayıt sıkıştırılıp yazıya çevrilir. Yarım kalan maç taşınmaz. */
const KODBAS = 'SO1-';
const akis = async (b, A) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(A)).arrayBuffer());
async function tasiKod() {
  const { oturum, yarim, ...d } = S, b = await akis(new TextEncoder().encode(JSON.stringify(d)), new CompressionStream('deflate-raw'));
  let t = ''; for (const x of b) t += String.fromCharCode(x); return KODBAS + btoa(t);
}
async function tasiAl(kod) {
  kod = String(kod).replace(/\s+/g, ''); if (!kod.startsWith(KODBAS)) throw new Error('kod');
  const j = new TextDecoder().decode(await akis(Uint8Array.from(atob(kod.slice(KODBAS.length)), c => c.charCodeAt(0)), new DecompressionStream('deflate-raw'))), d = JSON.parse(j);
  if (!d || typeof d !== 'object' || !d.k || typeof d.k !== 'object' || j.includes('<')) throw new Error('kod');
  const y = { ...BOS_KAYIT(), ...goc(d), oturum: null }; S = S.basladi ? { ...birlestir(S, y), oturum: S.oturum } : { ...y, basladi: true }; kaydet();
}
