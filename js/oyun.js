/* Oyun motoru: soru seçimi, uyarlanan zorluk, aralıklı tekrar ve ödüller. Ekran bilmez. */
const LIG = [
  { ad: 'Sayılar Ligi', kisa: 'Sayılar', kupa: 'Bronz Kupa', renk: '#1f6fd6', soz: 'Sayıları tanı, sırala, tahmin et.' },
  { ad: 'İşlem Ligi', kisa: 'İşlemler', kupa: 'Gümüş Kupa', renk: '#c8321f', soz: 'Topla, çıkar, çarp, böl ve problem çöz.' },
  { ad: 'Ölçü ve Şekil Ligi', kisa: 'Ölçü ve şekil', kupa: 'Altın Kupa', renk: '#8a5a00', soz: 'Kesirler, uzunluk, kütle, para ve şekiller.' },
  { ad: 'Saat ve Grafik Ligi', kisa: 'Saat ve grafik', kupa: 'Zaman Kupası', renk: '#1d7a3c', soz: 'Saatleri oku, tabloları ve grafikleri çöz.' }
];
/* Her dersin ligleri kendi onluğunda durur: matematik 0–3, fen 10–13… Büyük kupa: taban + 4. */
LIG[10] = { ad: 'Keşif ve Canlılar Ligi', kisa: 'Keşif ve canlılar', kupa: 'Kâşif Kupası', renk: '#1d7a3c', soz: 'Bilim insanı gibi gözle, canlıları tanı.' };
LIG[11] = { ad: 'Yer ve Madde Ligi', kisa: 'Yer ve madde', kupa: 'Maden Kupası', renk: '#8a5a00', soz: 'Kayaçlar, fosiller, maddeler ve karışımlar.' };
LIG[12] = { ad: 'Hareket ve Elektrik Ligi', kisa: 'Hareket ve elektrik', kupa: 'Enerji Kupası', renk: '#c8321f', soz: 'Kuvveti keşfet, elektriği güvenle kullan.' };
LIG[13] = { ad: 'Toprak ve Yaşam Ligi', kisa: 'Toprak ve yaşam', kupa: 'Doğa Kupası', renk: '#1f6fd6', soz: 'Toprağı tanı, yaşam alanlarını koru.' };
LIG[20] = { ad: 'Ben ve Çevrem Ligi', kisa: 'Okul, sağlık, güvenlik', kupa: 'Dostluk Kupası', renk: '#1f6fd6', soz: 'Kendini tanı, sağlıklı ve güvende kal.' };
LIG[21] = { ad: 'Aile ve Toplum Ligi', kisa: 'Aile ve toplum', kupa: 'Dayanışma Kupası', renk: '#c8321f', soz: 'Ailem, yardımlaşma ve meslekler.' };
LIG[22] = { ad: 'Ülkem Ligi', kisa: 'Yaşadığım yer ve ülkem', kupa: 'Cumhuriyet Kupası', renk: '#96203c', soz: 'Ülkemi, yönetimini ve Atatürk’ü tanı.' };
LIG[23] = { ad: 'Doğa ve Bilim Ligi', kisa: 'Doğa, bilim, sanat', kupa: 'Yeşil Kupa', renk: '#1d7a3c', soz: 'Doğayı koru, yönünü bul, bilim ve sanatı keşfet.' };
LIG[30] = { ad: 'Sözcük Ligi', kisa: 'Sözcükler', kupa: 'Söz Kupası', renk: '#1f6fd6', soz: 'Sözcüklerin anlamlarıyla oyna.' };
LIG[31] = { ad: 'Yazım Ligi', kisa: 'Yazım ve noktalama', kupa: 'Kalem Kupası', renk: '#c8321f', soz: 'Doğru yaz, işaretleri yerine koy.' };
LIG[32] = { ad: 'Cümle Ligi', kisa: 'Cümleler', kupa: 'Cümle Kupası', renk: '#8a5a00', soz: 'Cümleleri kur, anla, yorumla.' };
LIG[33] = { ad: 'Okuma Ligi', kisa: 'Okuduğunu anlama', kupa: 'Kitap Kupası', renk: '#1d7a3c', soz: 'Kısa metinleri oku, sorularını çöz.' };
LIG[40] = { ad: 'Hello League', kisa: 'Tanışma ve okul', kupa: 'Hello Cup', renk: '#1f6fd6', soz: 'Selamlaş, tanış, okulunu anlat.' };
LIG[41] = { ad: 'Family League', kisa: 'Ailem ve ben', kupa: 'Family Cup', renk: '#c8321f', soz: 'Aileni, giysilerini ve gününü anlat.' };
LIG[42] = { ad: 'City League', kisa: 'Şehrim', kupa: 'City Cup', renk: '#8a5a00', soz: 'Lokantada sipariş ver, sorular sor.' };
LIG[43] = { ad: 'Nature League', kisa: 'Doğa', kupa: 'Nature Cup', renk: '#1d7a3c', soz: 'Aylar, hava, çiftlik ve kısa metinler.' };
const DERSLER = { mat: { ad: 'Matematik', t: 0, r: 'abakus', kupa: 'Matematik' }, tur: { ad: 'Türkçe', t: 30, r: 'kitap', kupa: 'Türkçe' }, hayat: { ad: 'Hayat Bilgisi', t: 20, r: 'ev', kupa: 'Hayat Bilgisi' }, fen: { ad: 'Fen Bilimleri', t: 10, r: 'mikroskop', kupa: 'Fen Bilimleri' }, ing: { ad: 'İngilizce', t: 40, r: 'dunya', kupa: 'İngilizce' } };
const dersKonu = d => KONULAR.filter(k => Math.floor(k.lig / 10) * 10 === DERSLER[d].t);
const dersLig = d => [0, 1, 2, 3].map(i => DERSLER[d].t + i).filter(i => ligKonu(i).length);
const konuDers = k => Object.keys(DERSLER).find(d => DERSLER[d].t === Math.floor(k.lig / 10) * 10);
const acikDers = () => Object.keys(DERSLER).filter(d => dersKonu(d).length);
const aktif = () => acikDers().includes(S.brans) ? S.brans : 'mat';
const konuBul = id => KONULAR.find(k => k.id === id);
const ligKonu = l => KONULAR.filter(k => k.lig === l);
const ARALIK = [1, 3, 7, 16, 35];
const oynandi = id => (S.k[id]?.m || 0) > 0;
const tekrarlar = () => { const b = gunAd(); return KONULAR.filter(k => S.k[k.id]?.t && S.k[k.id].t <= b).sort((x, y) => S.k[x.id].t < S.k[y.id].t ? -1 : 1); };
const siradaki = (d = aktif()) => dersKonu(d).find(k => !oynandi(k.id)) || dersKonu(d).sort((a, b) => (S.k[a.id].y - S.k[b.id].y) || (basari(a.id) - basari(b.id)))[0];
const basari = id => { const s = S.k[id]?.son || ''; return s ? [...s].filter(c => c === '1').length / s.length : 0; };
const ustalik = id => { const k = S.k[id]; if (!k || !k.s) return 0; return Math.min(1, k.s / 10) * basari(id) * (.7 + .1 * k.y); };
const puanlar = () => { const r = {}, D = acikDers(); for (const d of D) { const L = dersKonu(d); r[d] = Math.round(40 + 59 * L.reduce((t, k) => t + ustalik(k.id), 0) / L.length); } r.genel = Math.round(D.reduce((t, a) => t + r[a], 0) / D.length); return r; };
const toplamYildiz = () => KONULAR.reduce((t, k) => t + (S.k[k.id]?.y || 0), 0);

/* ---- Çarpım tablosu: her çarpım ayrı ayrı izlenir ---- */
const OLGULAR = []; for (const a of [2, 10, 5, 3, 4, 9, 6, 7, 8]) for (let b = 2; b <= 10; b++) { const k = a < b ? `${a}x${b}` : `${b}x${a}`; if (!OLGULAR.includes(k)) OLGULAR.push(k); }
function olguIsle(k, iyi) { const o = S.olgu[k] || (S.olgu[k] = { b: 0, t: '' }); o.b = iyi ? Math.min(5, o.b + 1) : Math.max(0, Math.min(1, o.b - 1)); o.t = gunEkle(iyi ? [0, 1, 3, 7, 16, 35][o.b] : 0); }
function olguSec(gor) {
  const b = gunAd(), son = gor.slice(-4), uy = k => !son.includes(k);
  const zayif = OLGULAR.filter(k => S.olgu[k] && S.olgu[k].t <= b && uy(k)), yeni = OLGULAR.filter(k => !S.olgu[k]), acik = OLGULAR.filter(k => S.olgu[k] && S.olgu[k].b < 2).length;
  let k; if (zayif.length && (Math.random() < .7 || acik > 8 || !yeni.length)) k = R.sec(zayif.slice(0, 8)); else if (yeni.length && acik <= 8) k = yeni[0]; else k = R.sec(OLGULAR.filter(uy));
  const [x, y] = k.split('x').map(Number); return Math.random() < .5 ? [x, y] : [y, x];
}

/* ---- Oturum ---- */
const yarimMi = o => !!o && !o.bitti && (o.tur === 'ders' ? o.i > 0 : o.q && o.sonuc.length > 0);
/* Yarım kalan maç, araya başka bir çalışma girince kaybolmaz */
function yarimSakla(tur, id) { const o = S.oturum; if (o && o.tur !== 'ders' && yarimMi(o) && !(o.tur === tur && o.id === (id || ''))) S.yarim = o; if (S.yarim && S.yarim.tur === tur && S.yarim.id === (id || '')) S.yarim = null; }
function yarimGetir() { if (S.yarim && !yarimMi(S.oturum)) { S.oturum = S.yarim; S.yarim = null; kaydet(); } }
const TUR = { mac: 'Maç', isinma: 'Isınma turu', rovans: 'Rövanş maçı', kupa: 'Kupa finali', buyuk: 'Büyük final', serbest: 'Serbest çalışma', carpim: 'Çarpım tablosu' };
function oturumAc(tur, x = {}) {
  let konular = x.konular || [], toplam = x.toplam ?? 10;
  if (tur === 'mac') konular = Array(10).fill(x.id);
  if (tur === 'isinma') { const o = dersKonu(aktif()).filter(k => oynandi(k.id)).sort((a, b) => basari(a.id) - basari(b.id)), z = R.al(o.slice(0, 5), 3), d = R.al(o.filter(k => !z.includes(k)), 5 - z.length); let L = [...z, ...d]; if (!L.length) L = dersKonu(aktif()).slice(0, 2); konular = R.karistir(Array.from({ length: 5 }, (_, i) => L[i % L.length].id)); toplam = 5; }
  if (tur === 'rovans') { const L = tekrarlar().slice(0, 4), n = L.length > 2 ? 2 : L.length === 2 ? 3 : 5; konular = R.karistir(L.flatMap(k => Array(n).fill(k.id))); toplam = konular.length; }
  if (tur === 'kupa') { const L = R.karistir(ligKonu(x.lig)); konular = R.karistir(Array.from({ length: 15 }, (_, i) => L[i % L.length].id)); toplam = 15; }
  if (tur === 'buyuk') { konular = R.karistir(dersLig(x.brans).flatMap((l, _, D) => R.al(ligKonu(l), Math.ceil(20 / D.length)))).map(k => k.id).slice(0, 20); toplam = 20; }
  if (tur === 'carpim') toplam = 12;
  if (tur === 'serbest') konular = R.karistir(konular);
  yarimSakla(tur, x.id);
  S.oturum = { tur, id: x.id || '', brans: x.brans || '', lig: x.lig ?? null, konular, toplam, zor: x.zor || 0, i: 0, ek: [], sonuc: [], gor: [], olgular: [], seri: 0, z: {}, st: {}, tip: {}, q: null, kid: '', den: 0, bitti: false, bas: Date.now(), son: Date.now(), jeton: 0 };
  soruSec(); kaydet(); return S.oturum;
}
const iz = q => { let h = 0; for (const c of q.g || '') h = (h * 31 + c.charCodeAt(0)) | 0; return (q.s + h + (q.t === 'secim' ? '' : JSON.stringify([q.d, q.c, q.t === 'grup' ? q.o : q.m]))).replace(/\s+/g, ''); };
const kalip = q => q.t + q.s.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/[A-ZÇĞİÖŞÜ][a-zçğıöşü]+’?[a-zçğıöşü]*/g, 'A').replace(/\d+(’[a-zçğıöşü]+)?/g, '#').replace(/#[\s#+−×÷=?.:]*#/g, '#').slice(0, 90); // aynı tür soruları tanır
function soruSec() {
  const o = S.oturum; o.den = 0; o.yanlis = [];
  if (o.tur === 'carpim') { let ab = o.i >= o.toplam && o.ek.length ? o.ek.shift().split('x').map(Number) : olguSec(o.olgular); o.q = carpSoru(...ab); o.olgular.push(o.q.olgu); o.kid = 'carpim'; return; }
  const ek = o.i >= o.toplam && o.toplam ? o.ek.shift() : null; o.kid = ek ? ek.k : o.konular[o.i % o.konular.length];
  const k = konuBul(o.kid); let z = o.zor || o.z[o.kid]?.z || S.k[o.kid]?.z || 1; if (o.tur === 'mac' && !o.i && !oynandi(o.kid)) z = 1; o.z[o.kid] ||= { z, d: 0 };
  if (!o.zor && z > 1 && Math.random() < .15) z--; // arada kolay soru: güven tazeler
  const tip = o.tip[o.kid] ||= {}, L = ek ? [k.sor[ek.z][ek.f]] : k.sor[z - 1], ad = L.map((f, i) => (f.name || String(f)).replace(/\d/g, '') + L.slice(0, i).filter(g => String(g) === String(f)).length); let q, en = 1e9, sec = 0;
  for (let n = 0; n < 36 && en > 0; n++) for (const i of R.karistir(L.map((_, i) => i))) { // uzatmada kaçan soruyu üreten kural, normalde en az gelen tür seçilir
    const a = L[i](), kp = kalip(a), puan = (o.gor.includes(iz(a)) ? 100 : 0) + (ek ? (kp === ek.kp ? 0 : 1) : (tip[ad[i]] || 0) + (tip[kp] || 0) * .5); if (puan < en) { en = puan; q = a; sec = i; } }
  if (!ek) { tip[ad[sec]] = (tip[ad[sec]] || 0) + 1; tip[kalip(q)] = (tip[kalip(q)] || 0) + 1; o.kay = { z: z - 1, f: sec }; } else o.kay = { z: ek.z, f: ek.f };
  o.gor.push(iz(q)); if (o.gor.length > 60) o.gor.shift(); o.q = q;
}
/* Cevabı işler: 'gol' | 'ikinci' (dönen topu tamamladı) | 'direk' (ipucu) | 'cozum' */
function cevapla(iyi) {
  const o = S.oturum, ilk = !o.den, simdi = Date.now(), gun = S.gun[gunAd()] ||= { s: 0, d: 0, dk: 0 };
  o.den++; gun.dk += Math.min(120, (simdi - o.son) / 1000) / 60; o.son = simdi;
  if (ilk) {
    gun.s++; if (iyi) gun.d++;
    const k = kon(o.kid === 'carpim' ? 'carpim' : o.kid); k.s++; if (iyi) k.g++; k.son = (k.son + (iyi ? 1 : 0)).slice(-12);
    if (o.q.olgu) olguIsle(o.q.olgu, iyi);
    const st = o.st[o.kid] ||= { n: 0, d: 0 }; st.n++; if (iyi) st.d++;
    const z = o.z[o.kid]; if (z && !o.zor) { z.d = iyi ? z.d + 1 : 0; if (iyi && z.d >= 2 && z.z < 3) { z.z++; z.d = 0; } if (!iyi && z.z > 1) z.z--; k.z = z.z; }
    o.seri = iyi ? o.seri + 1 : 0;
  }
  let r;
  if (iyi) { o.sonuc.push(ilk ? 2 : 1); const j = ilk ? 2 : 1; o.jeton += j; S.jeton += j; S.kazanc += j; r = ilk ? 'gol' : 'ikinci'; }
  else if (o.den >= 2 || o.q.o?.length === 2 && o.q.t === 'secim') { o.sonuc.push(0); r = 'cozum'; }
  else r = 'direk';
  if (r !== 'direk') { o.cevaplandi = true; if (r !== 'gol' && o.toplam && o.ek.length < 3 && o.sonuc.length <= o.toplam) o.ek.push(o.tur === 'carpim' ? o.q.olgu : { k: o.kid, kp: kalip(o.q), ...o.kay }); }
  kaydet(); return r;
}
/* Sıradaki soruya geçer; oyun bittiyse true döner */
function ilerle() {
  const o = S.oturum; o.i++; o.cevaplandi = false; o.son = Date.now();
  if (o.toplam && o.i >= o.toplam && !o.ek.length) { oturumBitir(); return true; }
  soruSec(); kaydet(); return false;
}
function oturumBitir() {
  const o = S.oturum, n = o.sonuc.length || 1, p = o.sonuc.reduce((t, x) => t + (x === 2 ? 1 : x ? .6 : 0), 0) / n; o.bitti = true; o.p = p;
  o.yildiz = o.sonuc.length < 5 ? 0 : p >= .85 ? 3 : p >= .62 ? 2 : 1;
  const bonus = !o.sonuc.length ? 0 : { mac: 2 + o.yildiz * 3, isinma: S.isinma === gunAd() ? 0 : 8, rovans: 10, kupa: p >= .6 ? 30 : 3, buyuk: p >= .6 ? 60 : 5, serbest: 0, carpim: 5 }[o.tur]; o.bonus = bonus; S.jeton += bonus; S.kazanc += bonus;
  if (o.tur === 'mac') { const k = kon(o.id); k.m++; o.eski = k.y; k.y = Math.max(k.y, o.yildiz); if (!k.b) k.b = 1; k.t = gunEkle(ARALIK[k.b - 1]); }
  if (o.tur === 'isinma') S.isinma = gunAd();
  if (o.tur === 'rovans') for (const [id, s] of Object.entries(o.st)) { const k = kon(id); k.b = s.d / s.n >= .7 ? Math.min(5, k.b + 1) : Math.max(1, k.b - 1); k.t = gunEkle(ARALIK[k.b - 1]); }
  if (o.tur === 'kupa' && p >= .6) { o.kupa = o.lig; o.yeniKupa = !S.kupa[o.lig]; S.kupa[o.lig] = S.kupa[o.lig] || gunAd(); }
  if (o.tur === 'buyuk' && p >= .6) { const b = DERSLER[o.brans || 'mat'].t + 4; o.kupa = b; o.yeniKupa = !S.kupa[b]; S.kupa[b] = S.kupa[b] || gunAd(); }
  o.q = null; o.gor = []; kaydet();
}

/* ---- Forma: maskotun beyaz forması çocuğun renkleriyle boyanır ---- */
const RENKLER = { kirmizi: ['Kırmızı', '#e0301e'], sari: ['Sarı', '#ffc61a'], lacivert: ['Lacivert', '#274b9f'], mavi: ['Mavi', '#2f8cf0'], turkuaz: ['Turkuaz', '#22b8b0'], yesil: ['Yeşil', '#2fa84f'], turuncu: ['Turuncu', '#ff8420'], bordo: ['Bordo', '#96203c'], pembe: ['Pembe', '#f277a8'], siyah: ['Siyah', '#3b4048'], beyaz: ['Beyaz', '#ffffff'], gri: ['Gri', '#a9b0bb'], mor: ['Mor', '#7b4fd0'], altin: ['Altın', '#e9b93a'], nane: ['Nane', '#8fe3c0'] };
const DESEN = { duz: ['Düz', 0], cubuklu: ['Çubuklu', 30], parcali: ['Parçalı', 30], yatay: ['Halkalı', 45], kusak: ['Çapraz kuşak', 60], kareli: ['Damalı', 90], incecubuk: ['İnce çubuk', 40], gogus: ['Göğüs bandı', 40], ucgen: ['V şerit', 60], yarim: ['Üst alt', 50], puantiye: ['Benekli', 70], zikzak: ['Zikzak', 90] };
const TOPLAR = { klasik: ['Klasik', 0], ates: ['Ateş', 40], okyanus: ['Okyanus', 40], karpuz: ['Karpuz', 70], yildiz: ['Yıldız', 90], altin: ['Altın', 150], kartal: ['Kara kartal', 50], buz: ['Buz', 60], seker: ['Şeker', 60], orman: ['Orman', 60], gece: ['Gece mavisi', 80], neon: ['Neon', 100] };
const BASLIK = { '': ['Yok', 0], bant: ['Saç bandı', 30], sapka: ['Şapka', 50], bere: ['Çizgili bere', 60], korsan: ['Bandana', 70], kulaklik: ['Kulaklık', 80], kep: ['Mezuniyet kepi', 120], tac: ['Şampiyon tacı', 200] };
const GOZLUK = { '': ['Yok', 0], gozluk: ['Kırmızı gözlük', 40], gunes: ['Güneş gözlüğü', 60], yildizg: ['Yıldız gözlük', 90] };
const BOYUN = { '': ['Yok', 0], atki: ['Taraftar atkısı', 40], papyon: ['Papyon', 40], madalya: ['Madalya', 80], pelerin: ['Kahraman pelerini', 130] };
const STAT = { gunduz: ['Gündüz', 0], aksam: ['Gün batımı', 70], gece: ['Gece maçı', 100] };
const KUTLAMA = { yazi: ['Gol yazısı', 0], konfeti: ['Konfeti', 40], yildiz: ['Yıldız yağmuru', 60], tuy: ['Kartal tüyleri', 80], fisek: ['Havai fişek', 110] };
const TUSSES = { tik: ['Klavye', 0], top: ['Top', 0], balon: ['Baloncuk', 0], zil: ['Zil', 0], davul: ['Davul', 0], yok: ['Sessiz', 0] };
const RAF = { desen: DESEN, top: TOPLAR, bas: BASLIK, goz: GOZLUK, boyun: BOYUN, stat: STAT, gol: KUTLAMA, tus: TUSSES };
/* Formanın deseni; hem maskot hem raftaki küçük formalar bununla boyanır. cx: göğüs ortası, u: şerit eni */
function desenCiz(x, desen, cx, u, w, h, cy = h * .67) {
  if (desen === 'cubuklu') for (let i = -9; i < 9; i += 2) x.fillRect(cx + (i - .5) * u * .8, 0, u * .8, h);
  if (desen === 'incecubuk') for (let i = -20; i < 20; i++) x.fillRect(cx + (i * .62 - .1) * u, 0, u * .2, h);
  if (desen === 'parcali') x.fillRect(cx, 0, w, h);
  if (desen === 'yatay') for (let i = 0; i < 40; i += 2) x.fillRect(0, i * u * .75, w, u * .75);
  if (desen === 'gogus') x.fillRect(0, cy - u * .7, w, u * 1.2);
  if (desen === 'yarim') x.fillRect(0, cy - u * .1, w, h);
  if (desen === 'kusak') { x.save(); x.translate(cx, cy); x.rotate(-.75); x.fillRect(-w, -u * .75, 2 * w, u * 1.5); x.restore(); }
  if (desen === 'ucgen' || desen === 'zikzak') { x.save(); x.strokeStyle = x.fillStyle; x.lineWidth = u * .7; const k = desen === 'ucgen' ? 1 : 5, g = desen === 'ucgen' ? u * 2.4 : u * .9; for (let s = desen === 'ucgen' ? 0 : -2; s < (desen === 'ucgen' ? 1 : 3); s++) { x.beginPath(); for (let i = -k; i <= k; i++) x.lineTo(cx + i * g, cy + s * u * 1.7 + (desen === 'ucgen' ? (i ? -u * 1.7 : u * .5) : (i % 2 ? -u * .4 : u * .4))); x.stroke(); } x.restore(); }
  if (desen === 'kareli') for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) if ((i + j) % 2) x.fillRect(i * u * .7, j * u * .7, u * .7, u * .7);
  if (desen === 'puantiye') for (let i = -12; i < 12; i++) for (let j = -12; j < 12; j++) { x.beginPath(); x.arc(cx + (i + (j % 2 ? .5 : 0)) * u * 1.05, cy + j * u * .9, u * .28, 0, 7); x.fill(); }
}
const resim = {}; const yukle = s => resim[s] ||= new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = `img/${s}.webp`; });
/* Maskotun beyaz forması, şortu ve kramponu çocuğun renkleriyle boyanır; aksesuarlar aynı pozda ayrı katman olarak üstüne gelir. */
const GOGUS = { selam: [.538, .644], dusun: [.542, .65], sevinc: [.501, .634], anlat: [.421, .65], sut: [.485, .652], uzgun: [.489, .651] };
async function tikoCiz(c, poz, f = S) {
  const anahtar = c.dataset.an = poz + Math.random(), ek = ['boyun', 'goz', 'bas'].map(t => f[t]).filter(Boolean), [a, mf, ms, mk, ...E] = await Promise.all(['', '_mf', '_ms', '_mk', ...ek.map(e => '_' + e)].map(s => yukle('kartal_' + poz + s))); if (!a || c.dataset.an !== anahtar) return;
  const w = a.width, h = a.height, R1 = k => (RENKLER[k] || RENKLER.siyah)[1], [px, py] = GOGUS[poz] || [.5, .6]; c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(a, 0, 0);
  const boya = (m, ciz) => { if (!m) return; const t = document.createElement('canvas'); t.width = w; t.height = h; const x = t.getContext('2d'); ciz(x); x.globalCompositeOperation = 'destination-in'; x.drawImage(m, 0, 0, w, h); g.globalCompositeOperation = 'multiply'; g.drawImage(t, 0, 0); g.globalCompositeOperation = 'source-over'; };
  boya(mf, x => { x.fillStyle = R1(f.renk); x.fillRect(0, 0, w, h); x.fillStyle = R1(f.renk2); desenCiz(x, f.desen, px * w, w * .085, w, h, py * h); });
  boya(ms, x => { x.fillStyle = R1(f.sort); x.fillRect(0, 0, w, h); }); boya(mk, x => { x.fillStyle = R1(f.krampon); x.fillRect(0, 0, w, h); });
  E.forEach(e => e && g.drawImage(e, 0, 0, w, h)); c.classList.add('hazir');
}
