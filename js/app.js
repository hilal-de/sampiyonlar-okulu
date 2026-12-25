/* Ekranlar */
const ust = document.getElementById('ust'), ana = document.getElementById('ana'), alt = document.getElementById('alt'), duyuru = document.getElementById('duyuru');
const az = matchMedia('(prefers-reduced-motion: reduce)');
const yildizlar = (n, b = 18) => `<span class="yld" role="img" aria-label="3 yıldızdan ${n}">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" width="${b}" height="${b}" class="${i <= n ? 'v' : ''}"><path d="M12 2.5l2.900 6.200 6.700.8-5 4.600 1.400 6.700-6-3.400-6 3.400 1.400-6.700-5-4.600 6.700-.8z"/></svg>`).join('')}</span>`;
const jetonIk = '<span class="jtn" aria-hidden="true"></span>';
const topG = (t, b, ek = '') => `<span class="top ${ek}" style="--b:${b}px;background-image:url(img/top_${t}.webp)"></span>`;
const tiko = (poz, sinif = '') => `<canvas class="tiko ${sinif}" data-poz="${poz}" role="img" aria-label="Pençe"></canvas>`;
const tikolar = (k = ana) => k.querySelectorAll('canvas[data-poz]').forEach(c => tikoCiz(c, c.dataset.poz));
const dgm = (yazi, is, sinif = '', ek = '') => `<button type="button" class="dgm ${sinif}" data-is="${is}" ${ek}>${yazi}</button>`;
const statKur = () => document.body.dataset.stat = S.stat;
const takim = () => kacis(S.ad || 'Takımım');
let ekran = 'stadyum', sayfaTemiz = null;

const MENU = [['stadyum', 'Stadyum', 'stad'], ['kariyer', 'Kariyer', 'lig'], ['calisma', 'Antrenman sahası', 'calis'], ['soyunma', 'Soyunma odası', 'forma'], ['rapor', 'Rapor', 'rapor']];
function kabuk(mac) {
  document.body.classList.toggle('macta', !!mac);
  if (mac) { ust.replaceChildren(); alt.replaceChildren(); return; }
  const b = MENU.map(([h, a, i]) => `<a href="#${h}" ${ekran === h ? 'aria-current="page"' : ''}>${ik(i)}<span>${a}</span></a>`).join('');
  ust.innerHTML = `<a class="logo" href="#stadyum">${topG('klasik', 30)}<b>Şampiyonlar Okulu</b></a><nav aria-label="Ana menü">${b}</nav><div class="sag"><span class="jeton" title="Jeton">${jetonIk}<b>${S.jeton}</b></span>${sesDugme()}</div>`;
  alt.innerHTML = b;
}
const sesDugme = () => `<button type="button" class="yuv" data-is="ses" aria-pressed="${S.ses}" aria-label="Oyun sesleri" title="Oyun sesleri">${ik(S.ses ? 'ses' : 'sessiz')}</button>`;
const ciz = (h, sinif = '') => { ana.className = sinif; ana.innerHTML = h; tikolar(); scrollTo(0, 0); };

/* ---------- İlk açılış ---------- */
function ekranIlk() {
  kabuk(true); document.body.classList.remove('macta'); ekran = 'ilk';
  const f = { ad: '', no: 10, renk: 'siyah', renk2: 'beyaz', desen: 'cubuklu', sort: 'siyah', krampon: 'siyah' };
  ciz(`<section class="ilk"><div class="ilk-tiko">${tiko('selam')}<p class="balon">Merhaba, ben <b>Pençe</b>! Takım arkadaşı arıyorum. Formanı seç, sahaya çıkalım.</p></div>
  <form class="pano" autocomplete="off"><h1>Şampiyonlar Okulu’na hoş geldin</h1>
  <label>Adın ne?<input id="ad" maxlength="14" placeholder="Adını yaz" autocomplete="off"></label>
  <label>Forma numaran<span class="nosec"><button type="button" data-n="-1" aria-label="Azalt">−</button><output id="no">10</output><button type="button" data-n="1" aria-label="Artır">+</button></span></label>
  <fieldset><legend>Formanın rengi</legend>${renkSec('renk', f.renk)}</fieldset><fieldset><legend>İkinci renk</legend>${renkSec('renk2', f.renk2)}</fieldset>
  <button class="dgm ana" type="submit">Sahaya çık</button><button type="button" class="link" data-is="kodal">Başka cihazdan ilerleme kodum var</button></form></section>`, 'dolu');
  const F = ana.querySelector('form'), c = ana.querySelector('canvas'), yeni = () => tikoCiz(c, 'selam', f);
  yeni();
  F.addEventListener('click', e => { const b = e.target.closest('button[data-n],button[data-renk]'); if (!b) return; if (b.dataset.n) { f.no = (f.no + +b.dataset.n - 1 + 99) % 99 + 1; F.querySelector('#no').textContent = f.no; } else { f[b.dataset.alan] = b.dataset.renk; b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); yeni(); } });
  F.addEventListener('submit', e => { e.preventDefault(); Object.assign(S, f, { ad: F.querySelector('#ad').value.trim() || 'Kaptan', basladi: true }); kaydet(); SES.duduk(); location.hash === '#stadyum' ? git() : location.hash = 'stadyum'; });
}
const renkSec = (alan, sec) => `<div class="renkler">${Object.entries(RENKLER).map(([k, [a, h]]) => `<button type="button" data-alan="${alan}" data-renk="${k}" style="--r:${h}" aria-label="${a}" title="${a}" aria-pressed="${k === sec}"></button>`).join('')}</div>`;

/* ---------- Ders seçimi: bütün ana ekranlarda aynı şerit ---------- */
const dersSec = () => { const D = acikDers(); return D.length < 2 ? '' : `<div class="dersler" role="group" aria-label="Dersler">${D.map(d => { const L = dersKonu(d); return `<button type="button" class="dersb" data-is="brans:${d}" aria-pressed="${d === aktif()}">${res(DERSLER[d].r, 40)}<span><b>${DERSLER[d].ad}</b><small>${L.filter(k => oynandi(k.id)).length} / ${L.length} maç</small></span></button>`; }).join('')}</div>`; };
/* ---------- Stadyum (ana sayfa) ---------- */
function ekranStadyum() {
  const k = siradaki(), t = tekrarlar(), o = S.oturum, yarim = yarimMi(o), isn = S.isinma === gunAd(), br = aktif(), DK = dersKonu(br), bit = DK.filter(x => oynandi(x.id)).length, hic = !KONULAR.some(x => oynandi(x.id)), d = S.k[k.id], tb = DERSLER[br].t, ks = [0, 1, 2, 3, 4].filter(i => S.kupa[tb + i]).length;
  const saat = new Date().getHours(), selam = saat < 5 ? 'İyi geceler' : saat < 12 ? 'Günaydın' : saat < 18 ? 'Merhaba' : 'İyi akşamlar';
  ciz(`<section class="stad"><div class="stad-ic"><div class="stad-tiko">${tiko('selam')}<p class="balon"><b>${selam} ${takim()}!</b> ${yarim ? 'Kaldığın yerden devam edelim mi?' : t.length ? 'Eski rakipler rövanş istiyor.' : !isn && !hic ? 'Önce kısa bir ısınma turuna ne dersin?' : 'Bugün sahada harika işler yapacağız.'}</p></div>
  <article class="skor"><header><span>${yarim ? 'Yarım kalan' : oynandi(k.id) ? 'Yıldızını yükselt' : 'Sıradaki maç'}</span><span>${yarim ? (o.id ? LIG[konuBul(o.id).lig].ad : '') : LIG[k.lig].ad}</span></header>
  ${yarim ? `<h1>${o.tur === 'ders' ? konuBul(o.id).ad + ' antrenmanı' : o.id ? konuBul(o.id).ad : TUR[o.tur]}</h1><p>${o.tur === 'ders' ? 'Antrenmanın yarıda kalmıştı.' : `${o.sonuc.length} şut çektin, maç seni bekliyor.`}</p><div class="yan-yana">${dgm('Devam et', 'devam', 'ana')}${dgm('Bırak', 'birak', 'sade')}</div>`
      : `<h1>${k.ad}</h1><p>${k.ozet}</p><div class="yan-yana">${d?.a ? dgm('Maça çık', 'mac:' + k.id, 'ana') + dgm('Antrenmanı tekrarla', 'ders:' + k.id, 'sade') : dgm('Antrenmana başla', 'ders:' + k.id, 'ana') + dgm('Doğrudan maça çık', 'mac:' + k.id, 'sade')}</div>`}</article></div></section>
  <section class="serit">${dersSec()}
    <button type="button" class="kutucuk ${isn ? 'tamam' : ''}" data-is="isinma">${topG(S.top, 56)}<span><b>Isınma turu</b><small>${isn ? 'Bugünkü tamam. İstersen yine oyna.' : `${DERSLER[br].ad}: 5 soru, 8 jeton`}</small></span>${isn ? ik('tik', 28) : ''}</button>
    <button type="button" class="kutucuk" data-is="rovans" ${t.length ? '' : 'disabled'}><img src="img/ayi_hazir.webp" alt="" width="72" height="65"><span><b>Rövanş maçı</b><small>${t.length ? `${t.length} konu tekrar bekliyor` : !hic ? 'Bugün rövanş yok' : 'İlk maçından sonra açılır'}</small></span>${t.length ? `<em>${t.length}</em>` : ''}</button>
    ${br === 'mat' ? `<a class="kutucuk" href="#carpim"><span class="mini-carp">7×8</span><span><b>Çarpım tablosu</b><small>${OLGULAR.filter(x => S.olgu[x]?.b >= 3).length} / ${OLGULAR.length} çarpım ezberde</small></span></a>` : `<a class="kutucuk" href="#kartlar"><span class="mini-kart" aria-hidden="true"><i></i><i>?</i></span><span><b>${br === 'ing' ? 'Kelime kartları' : 'Bilgi kartları'}</b><small>${kartSay(br)}</small></span></a>`}
    <a class="kutucuk" href="#kariyer"><img src="img/kupa_${[0, 1, 2, 3].find(i => !S.kupa[tb + i]) ?? 4}.webp" alt="" width="62" height="59"><span><b>${bit} / ${DK.length} maç</b><small>${DK.reduce((t, x) => t + (S.k[x.id]?.y || 0), 0)} yıldız, ${ks} kupa</small></span></a>
  </section>`, 'dolu');
}

/* ---------- Kariyer ---------- */
function ekranKariyer() {
  const sr = siradaki(), br = aktif(), LL = dersLig(br), tb = DERSLER[br].t;
  ciz(`<div class="sayfa"><h1>Kariyer</h1><p class="giris">Her konu bir maç. Önce antrenman yap, sonra maça çık. Ligdeki bütün maçları oynayınca kupa finali açılır.</p>${dersSec()}
  ${LL.map(i => { const l = LIG[i], L = ligKonu(i), n = L.filter(k => oynandi(k.id)).length, ac = n === L.length; return `<section class="lig" id="lig${i}" style="--lr:${l.renk}"><header><h2>${l.ad}</h2><p>${l.soz}</p><span>${n} / ${L.length} maç</span></header>
    <div class="maclar">${L.map((k, j) => `<button type="button" class="macb ${k.id === sr.id ? 'sirada' : ''} ${oynandi(k.id) ? 'oynandi' : ''}" data-is="konu:${k.id}"><i>${j + 1}</i><span><b>${k.ad}</b>${k.id === sr.id && !oynandi(k.id) ? '<small>Sıradaki maç</small>' : yildizlar(S.k[k.id]?.y || 0)}</span></button>`).join('')}
    <button type="button" class="macb kupa" data-is="kupa:${i}" ${ac ? '' : 'disabled'}><img src="img/kupa_${i % 10}.webp" alt="" width="64" height="61" class="${S.kupa[i] ? '' : 'soluk'}"><span><b>${l.kupa} finali</b><small>${S.kupa[i] ? 'Kupa senin! Tekrar oyna' : ac ? 'Final seni bekliyor' : `${L.length - n} maç sonra açılır`}</small></span></button></div></section>`; }).join('')}
  <section class="lig buyuk"><img src="img/kupa_4.webp" alt="" width="120" height="114" class="${S.kupa[tb + 4] ? '' : 'soluk'}"><div><h2>${DERSLER[br].ad} büyük finali</h2><p>Dört kupayı da topla, bütün konulardan 20 şutluk büyük finale çık.</p>${dgm('Finale çık', 'buyuk:' + br, 'ana', LL.every(i => S.kupa[i]) ? '' : 'disabled')}</div></section></div>`);
}
function konuPenceresi(id) {
  const k = konuBul(id), d = S.k[id] || {}, yr = yarimMi(S.oturum) && S.oturum.id === id && S.oturum.tur;
  pencere(`<div class="konu"><div class="konu-tiko">${tiko('anlat')}</div><div><small>${LIG[k.lig].ad}${k.sinif === 2 ? ', 2. sınıf konusu' : ''}</small><h2>${k.ad}</h2><p>${k.ozet}</p>${d.m ? `<p class="durum">${yildizlar(d.y, 26)} <span>${d.m} maç oynadın. Son ${d.son.length} sorunun ${[...d.son].filter(c => c === '1').length} tanesini ilk vuruşta bildin.</span></p>` : ''}
  <div class="kanca">${ik('ampul', 26)}<p>${k.kanca}</p></div>
  ${yr ? `<p class="durum">${yr === 'ders' ? 'Antrenmanın' : 'Maçın'} yarıda kalmıştı.</p>` : ''}<div class="yan-yana">${yr ? dgm('Devam et', 'devam', 'ana') : ''}${dgm(yr === 'ders' ? 'Antrenmana baştan başla' : 'Antrenman', 'ders:' + id, d.a || yr ? 'sade' : 'ana')}${dgm(yr === 'mac' ? 'Maça baştan başla' : 'Maç', 'mac:' + id, d.a && !yr ? 'ana' : 'sade')}${dgm('Konu özeti', 'ozet:' + id, 'sade')}${dgm('Sınırsız alıştırma', 'sinirsiz:' + id, 'sade')}</div></div></div>`);
}
const ozetHtml = k => { const a = k.ders[0]; return `<div class="ozetk ${a.g ? 'gorselli' : ''}"><div>${a.m}</div>${a.g ? `<div class="gorsel">${a.g()}</div>` : ''}</div>`; };
function ozetPenceresi(id) { const k = konuBul(id); pencere(`<div class="ozetp"><small>Konu özeti</small><h2>${k.ad}</h2>${ozetHtml(k)}<div class="kanca">${ik('ampul', 26)}<p>${k.kanca}</p></div><div class="yan-yana">${ekran === 'mac' || ekran === 'ders' ? dgm('Tamam', 'kapat', 'ana') : dgm('Antrenman', 'ders:' + id, 'ana') + dgm('Maç', 'mac:' + id, 'sade')}</div></div>`); }
let pencereEski = null;
function pencere(h) { pencereKapat(); pencereEski = document.activeElement; const d = el('div', { class: 'ortu', html: `<div class="pencere" role="dialog" aria-modal="true" tabindex="-1"><button type="button" class="yuv kapat" data-is="kapat" aria-label="Kapat">${ik('kapat')}</button>${h}</div>` }); d.addEventListener('pointerdown', e => e.target === d && pencereKapat()); document.body.append(d); tikolar(d); d.firstChild.focus(); }
function pencereKapat() { const p = document.querySelector('.ortu'); if (p) { p.remove(); pencereEski?.focus?.(); } }

/* ---------- Antrenman sahası (serbest çalışma) ---------- */
const OZEL = [['problem', 'Problemler', 'Oku, düşün, planla, çöz.', ['problem1', 'problem2', 'problem-kur']], ['islem', 'Dört işlem', 'Topla, çıkar, çarp, böl.', ['toplama', 'cikarma', 'carpma', 'bolme', 'zihinden']], ['saat', 'Saatler', 'Tam, yarım, çeyrek ve dakikalar.', ['tam-yarim', 'ceyrek', 'dakika', 'dijital', 'zaman-birim', 'sure']], ['veri', 'Grafikler', 'Çetele, tablo, şekil ve nokta grafiği.', ['cetele', 'sekil-grafik', 'nokta', 'karar']]];
const secili = { k: new Set(), n: 10, z: 0 };
function ekranCalisma() {
  const gor = { problem: G.kart(G.gruplar(3, 4)), islem: '<span class="iri">24 × 3</span>', saat: G.saat(4, 15), veri: '' };
  ciz(`<div class="sayfa"><h1>Antrenman sahası</h1><p class="giris">İstediğin konudan istediğin kadar şut çek. Sorular her seferinde değişir.</p>${dersSec()}
  ${aktif() !== 'mat' ? '' : `<div class="ozel">${OZEL.map(([i, a, s, L]) => `<button type="button" class="ozelb" data-is="ozel:${i}"><span class="ozg" aria-hidden="true">${i === 'veri' ? '<svg viewBox="0 0 120 90" style="--w:110px"><path d="M10 6v76h104" fill="none" stroke="#17263b" stroke-width="3"/><path d="M28 82V50M52 82V26M76 82V60M100 82V38" stroke="#1f6fd6" stroke-width="14"/></svg>' : gor[i]}</span><b>${a}</b><small>${s}</small></button>`).join('')}<a class="ozelb" href="#carpim"><span class="ozg"><span class="iri">7 × 8</span></span><b>Çarpım tablosu</b><small>Unuttuklarını hatırlatır.</small></a></div>`}
  <section class="kendin"><h2>Kendi antrenmanını kur</h2>
  <div class="secenek"><fieldset><legend>Kaç şut?</legend>${[10, 20, 30, 0].map(n => `<button type="button" class="hap" data-is="adet:${n}" aria-pressed="${secili.n === n}">${n || 'Sınırsız'}</button>`).join('')}</fieldset><fieldset><legend>Zorluk</legend>${['Bana göre', 'Kolay', 'Orta', 'Zor'].map((a, n) => `<button type="button" class="hap" data-is="zor:${n}" aria-pressed="${secili.z === n}">${a}</button>`).join('')}</fieldset>${dgm(secili.k.size ? `${secili.k.size} konuyla başla` : 'Bütün ' + DERSLER[aktif()].ad + ' konularından başla', 'kendin', 'ana')}</div>
  ${dersLig(aktif()).map(i => `<fieldset class="kons"><legend>${LIG[i].kisa} <button type="button" class="link" data-is="hepsi:${i}">hepsini seç</button></legend>${ligKonu(i).map(k => `<button type="button" class="hap" data-is="sec:${k.id}" aria-pressed="${secili.k.has(k.id)}">${k.ad}</button>`).join('')}</fieldset>`).join('')}
</section></div>`);
}
function ekranCarpim() {
  const s = [2, 3, 4, 5, 6, 7, 8, 9, 10], du = (a, b) => { const o = S.olgu[a < b ? `${a}x${b}` : `${b}x${a}`]; return !o ? 0 : o.b >= 3 ? 3 : o.b >= 1 ? 2 : 1; };
  ciz(`<div class="sayfa carp"><div><h1>Çarpım tablosu</h1><p class="giris">Her antrenmanda 12 çarpım gelir. Unuttukların daha sık, bildiklerin daha seyrek sorulur. 3 × 7 ile 7 × 3 aynı sonucu verir, yani öğreneceğin çarpım sayısı düşündüğünün yarısı kadar.</p>
  ${dgm('Antrenmana başla', 'carpim', 'ana')}
  <ul class="isaret"><li><i class="c3"></i>Ezberde</li><li><i class="c2"></i>Öğreniyorum</li><li><i class="c1"></i>Tekrar gerek</li><li><i></i>Henüz sorulmadı</li></ul>
  <div class="kanca">${ik('ampul', 26)}<p><b>9’lar için parmak oyunu:</b> On parmağını aç. 9 × 4 için soldan 4. parmağını kapat. Solunda 3, sağında 6 parmak kaldı: <b>36</b>.</p></div></div>
  <div class="carp-kap"><table class="carpt"><tr><th>×</th>${s.map(b => `<th>${b}</th>`).join('')}</tr>${s.map(a => `<tr><th>${a}</th>${s.map(b => `<td class="c${du(a, b)}">${a * b}</td>`).join('')}</tr>`).join('')}</table></div></div>`);
}

/* ---------- Bilgi kartları: önce hatırla, sonra çevir; unutulan kart sık, bilinen seyrek gelir ---------- */
const kartAn = (d, k) => d + ':' + ogeAd(k[0]);
const kartBilinen = d => (KART[d] || []).filter(k => S.kartlar[kartAn(d, k)]?.b >= 2).length;
const kartSay = d => { const L = KART[d] || [], b = kartBilinen(d), o = L.filter(k => S.kartlar[kartAn(d, k)]).length - b; return o || b ? `${b ? b + ' aklında, ' : ''}${o} öğreniliyor` : L.length + ' kart seni bekliyor'; };
let kd = null;
function ekranKartlar(yeni) {
  const d = aktif(), L = KART[d] || []; if (!L.length) return IS.git('stadyum');
  if (yeni === true || !kd || kd.d !== d) { const g = gunAd(), v = k => S.kartlar[kartAn(d, k)], z = L.filter(k => v(k) && v(k).t <= g), y = L.filter(k => !v(k)), o = L.filter(k => v(k) && v(k).t > g); kd = { d, s: R.karistir([...R.karistir(z).slice(0, 7), ...y.slice(0, 10), ...R.karistir(o)].slice(0, 10)), i: 0, bil: 0, acik: false, ters: false }; }
  const ing = d === 'ing', ad = ing ? 'Kelime kartları' : 'Bilgi kartları';
  if (kd.i >= kd.s.length) {
    const ilk = S.kartgun[d] !== gunAd(); if (ilk && !kd.odul) { S.kartgun[d] = gunAd(); S.jeton += 5; S.kazanc += 5; kd.odul = 1; kaydet(); kabuk(); }
    ciz(`<div class="sayfa kartlik"><h1>${ad}</h1><div class="kson">${tiko('sevinc')}<div><h2>Tur tamam!</h2><p>${kd.n || 10} karttan ${kd.bil} tanesi aklındaydı.</p>${kd.odul ? `<p class="kazanc">${jetonIk} 5 jeton kazandın.</p>` : ''}<p>Bilemediklerin yarın yeniden gelecek. Bir kartı iki ayrı günde bilirsen “aklında” sayılır. Hatırlamaya çalışmak, tekrar okumaktan daha iyi öğretir.</p><div class="yan-yana">${dgm('Yeni tur', 'kartac', 'ana')}${dgm('Stadyuma dön', 'git:stadyum', 'sade')}</div></div></div></div>`); tusla = null; return;
  }
  const k = kd.s[kd.i]; kd.n ??= kd.s.length;
  const on = kd.i % 2 && ing ? k[1] : k[0], arka = on === k[0] ? k[1] : k[0], yz = (x, en) => `${oge(x, 130)}${en ? soyleD(ogeAd(x)) : ''}`;
  ciz(`<div class="sayfa kartlik"><h1>${ad}</h1><p class="giris">${ing ? 'Kelimeyi gör, anlamını içinden söyle, sonra kartı çevir.' : 'Cevabı önce içinden söyle, sonra kartı çevir.'} <b class="tekp">${kd.i + 1} / ${kd.n}</b></p>${dersSec()}
  <div class="bkart ${kd.acik ? 'acik' : ''}"><div class="by" >${yz(ing ? ogeAd(on) : on, ing && on === k[0])}</div>${kd.acik ? `<div class="by arka">${yz(arka, ing && arka === k[0])}</div>` : ''}</div>
  <div class="yan-yana orta">${kd.acik ? dgm('Biliyordum', 'kartc:1', 'ana') + dgm('Tekrar çalışayım', 'kartc:0', 'sade') : dgm('Kartı çevir', 'kartc:x', 'ana')}</div></div>`);
  ana.querySelector('.yan-yana .dgm.ana').focus({ preventScroll: true });
}

/* ---------- Soyunma odası ---------- */
let rafAcik = 'forma';
const sahipAd = (tur, k) => tur === 'desen' || tur === 'top' ? k : tur + ':' + k;
const RAFLAR = [['forma', 'Forma', ['desen']], ['aksesuar', 'Aksesuar', ['bas', 'goz', 'boyun']], ['toplar', 'Toplar', ['top']], ['stat', 'Stat ve kutlama', ['stat', 'gol']], ['sesler', 'Tuş sesi', ['tus']], ['kart', 'Ad ve numara', []]];
const RAFAD = { desen: 'Desen', top: 'Top', bas: 'Baş', goz: 'Gözlük', boyun: 'Boyun', stat: 'Stat', gol: 'Gol kutlaması', tus: 'Tuşlara basınca çıkan ses' };
const formaIk = k => `<canvas width="80" height="80" data-desen="${k}"></canvas>`;
const urunGor = { desen: formaIk, top: k => topG(k, 64), stat: k => `<img src="img/st_genis${k === 'gunduz' ? '' : '_' + k}.webp" alt="" width="96" height="60">`, tus: k => `<span class="tusik" aria-hidden="true">${{ tik: '7', top: topG('klasik', 40), balon: '<i class="blncuk"></i>', zil: ik('zil', 36), davul: ik('davul', 36), yok: ik('sessiz', 34) }[k]}</span>`, gol: k => `<span class="kutik ${k}" aria-hidden="true">${k === 'yazi' ? 'GOL!' : '<i></i><i></i><i></i><i></i><i></i>'}</span>` };
const aksGor = k => k ? `<span class="aks"><img src="img/ak_${k}.webp" alt=""></span>` : `<span class="aks yok">${ik('kapat', 30)}</span>`;
function ekranSoyunma() {
  const p = puanlar(), R0 = RAFLAR.find(r => r[0] === rafAcik);
  const satin = tur => `<h2>${RAFAD[tur]}</h2><div class="raf">${Object.entries(RAF[tur]).map(([k, [a, f]]) => { const v = !f || S.sahip.includes(sahipAd(tur, k)), s = S[tur] === k; return `<button type="button" class="urun" data-is="al:${tur}:${k}" aria-pressed="${s}" ${!v && S.jeton < f ? 'data-pahali' : ''}>${(urunGor[tur] || aksGor)(k)}<b>${a}</b><small>${s ? 'Seçili' : v ? (f ? 'Senin' : 'Ücretsiz') : `${jetonIk}${f}`}</small></button>`; }).join('')}</div>`;
  ciz(`<div class="sayfa soy"><div class="kart-kap"><article class="fkart"><header><span><b>${p.genel}</b><small>GENEL</small></span><span class="fno">${S.no}</span></header>${tiko('selam')}<h2>${takim()}</h2><dl class="dersli">${acikDers().map(d => `<div><dt>${DERSLER[d].ad}</dt><dd>${p[d]}</dd></div>`).join('')}<div><dt>Yıldız</dt><dd>${toplamYildiz()}</dd></div><div><dt>Kupa</dt><dd>${Object.keys(S.kupa).length}</dd></div></dl></article><p class="giris">Kartındaki puanlar maç oynadıkça yükselir. 99’a ulaşabilir misin?</p></div>
  <div><h1>Soyunma odası</h1><p class="giris"><span class="jeton">${jetonIk}<b>${S.jeton}</b></span> jetonun var. İlk vuruşta gol 2, dönen topu tamamlamak 1 jeton.</p>
  <div class="sekmeler" role="group" aria-label="Raflar">${RAFLAR.map(([k, a]) => `<button type="button" class="hap" data-is="raf:${k}" aria-pressed="${k === rafAcik}">${a}</button>`).join('')}</div><p id="soymesaj" role="status"></p>
  ${rafAcik === 'forma' ? `<h2>Forma rengi</h2>${renkSec('renk', S.renk)}<h2>İkinci renk</h2>${renkSec('renk2', S.renk2)}` : ''}${R0[2].map(satin).join('')}
  ${rafAcik === 'forma' ? `<h2>Şort rengi</h2>${renkSec('sort', S.sort)}<h2>Krampon rengi</h2>${renkSec('krampon', S.krampon)}` : ''}
  ${rafAcik === 'kart' ? `<form class="adform"><label>Adın<input id="ad2" maxlength="14" value="${takim()}" autocomplete="off"></label><label>Numaran<input id="no2" inputmode="numeric" maxlength="2" value="${S.no}" autocomplete="off"></label><button class="dgm ana">Kaydet</button></form>` : ''}</div></div>`);
  ana.querySelectorAll('canvas[data-desen]').forEach(c => { const x = c.getContext('2d'); x.save(); const P = new Path2D(); P.moveTo(26, 8); P.lineTo(6, 22); P.lineTo(14, 38); P.lineTo(22, 33); P.lineTo(22, 72); P.lineTo(58, 72); P.lineTo(58, 33); P.lineTo(66, 38); P.lineTo(74, 22); P.lineTo(54, 8); P.quadraticCurveTo(40, 20, 26, 8); P.closePath(); x.clip(P); x.fillStyle = RENKLER[S.renk][1]; x.fillRect(0, 0, 80, 80); x.fillStyle = RENKLER[S.renk2][1]; desenCiz(x, c.dataset.desen, 40, 10, 80, 80, 42); x.restore(); x.lineWidth = 3; x.strokeStyle = '#17263b'; x.lineJoin = 'round'; x.stroke(P); });
  ana.querySelector('.adform')?.addEventListener('submit', e => { e.preventDefault(); const no = +document.getElementById('no2').value; if (!(no >= 1 && no <= 99)) { const M = document.getElementById('soymesaj'); M.className = 'az'; M.textContent = 'Forma numarası 1 ile 99 arasında olmalı.'; return; } S.ad = document.getElementById('ad2').value.trim() || S.ad; S.no = Math.max(1, Math.min(99, parseInt(document.getElementById('no2').value) || S.no)); kaydet(); ekranSoyunma(); document.getElementById('soymesaj').textContent = 'Kaydedildi.'; });
}
const soyYenile = m => { const y = scrollY; kabuk(); ekranSoyunma(); scrollTo(0, y); if (m) document.getElementById('soymesaj').textContent = m; };

/* ---------- Rapor (veli ve öğretmen için) ---------- */
function ekranRapor() {
  const g = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return [d, S.gun[gunAd(d)] || { s: 0, d: 0, dk: 0 }]; }), mx = Math.max(20, ...g.map(x => x[1].s)), T = Object.values(S.gun), top = T.reduce((t, x) => t + x.s, 0), dg = T.reduce((t, x) => t + x.d, 0), dk = Math.round(T.reduce((t, x) => t + (x.dk || 0), 0));
  const oy = KONULAR.filter(k => S.k[k.id]?.s >= 4), zor = oy.filter(k => basari(k.id) < .65).sort((a, b) => basari(a.id) - basari(b.id)).slice(0, 5), iyi = oy.filter(k => basari(k.id) >= .85).slice(-6);
  ciz(`<div class="sayfa rapor"><h1>Çalışma raporu</h1><p class="giris">Bu sayfa anne, baba ve öğretmen için. “İlk vuruşta doğru”, ipucu almadan verilen doğru cevapların payıdır.</p>
  <dl class="ozet"><div><dt>Çözülen soru</dt><dd>${top}</dd></div><div><dt>İlk vuruşta doğru</dt><dd>${top ? '%' + Math.round(dg / top * 100) : '–'}</dd></div><div><dt>Çalışılan gün</dt><dd>${T.filter(x => x.s).length}</dd></div><div><dt>Toplam süre</dt><dd>${dk} dk</dd></div></dl>
  <section><h2>Son 14 günde çözülen soru</h2><div class="gunler" role="img" aria-label="Son 14 gün: ${g.map(x => x[1].s).join(', ')} soru">${g.map(([d, x]) => `<div title="${d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}: ${x.s} soru, ${x.d} ilk vuruşta doğru"><em>${x.s || ''}</em><i style="height:${x.s / mx * 100}%"></i><small>${d.getDate()}</small></div>`).join('')}</div></section>
  <div class="iki"><section><h2>Birlikte bakılacak konular</h2><p class="giris">Son 12 soruda ilk vuruşta doğru oranı</p>${zor.length ? `<ul class="konl">${zor.map(k => `<li><button type="button" class="link" data-is="konu:${k.id}">${k.ad}</button><span>%${Math.round(basari(k.id) * 100)}</span></li>`).join('')}</ul>` : `<p>${oy.length ? 'Şu an zorlanılan bir konu görünmüyor.' : 'Birkaç maçtan sonra burada zorlanılan konular listelenir.'}</p>`}</section>
  <section><h2>İyi giden konular</h2><p class="giris">Son 12 soruda ilk vuruşta doğru oranı</p>${iyi.length ? `<ul class="konl">${iyi.map(k => `<li><span>${k.ad}</span><span>%${Math.round(basari(k.id) * 100)}</span></li>`).join('')}</ul>` : '<p>İlk vuruşta doğru oranı %85’i geçen konular burada görünür.</p>'}</section></div>
  <section><h2>Bütün konular</h2>${dersSec()}<div class="tkap"><table class="rtab"><thead><tr><th>Konu</th><th>Antrenman</th><th>Maç</th><th>Soru</th><th>İlk vuruşta doğru</th><th>Sonraki tekrar</th></tr></thead>${dersLig(aktif()).map(i => `<tbody><tr><th colspan="6" scope="rowgroup">${LIG[i].ad}</th></tr>${ligKonu(i).map(k => { const d = S.k[k.id]; return `<tr><td>${k.ad}</td><td>${d?.a ? 'Yapıldı' : '–'}</td><td>${d?.m || '–'}</td><td>${d?.s || '–'}</td><td>${d?.s ? `%${Math.round(d.g / d.s * 100)}` : '–'}</td><td>${d?.t ? new Date(d.t + 'T12:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }) : '–'}</td></tr>`; }).join('')}</tbody>`).join('')}</table></div></section>
  <section class="nasil"><h2>Uygulama nasıl çalışıyor?</h2><p>Konular ve soru türleri Millî Eğitim Bakanlığının 3. sınıf ders ve çalışma kitaplarına göre hazırlandı. Matematiğe 2. sınıftan saatler ve grafikler eklendi. Her antrenman kısa bir konu özetiyle başlar, örneklerle sürer ve her adımda bir deneme sorusu gelir. Maçlarda sorular her seferinde değişir. Yanlış cevapta puan silinmez; önce ipucu, gerekirse çözüm gelir ve benzer bir soru yeniden sorulur.</p><p>Biten konular 1, 3, 7, 16 ve 35 gün arayla rövanş maçında geri gelir. Günde 10–15 dakika, uzun ama seyrek çalışmadan daha kalıcıdır.</p><p><small>Küçük nesne resimlerinin bir bölümü Microsoft Fluent Emoji koleksiyonundandır (MIT lisansı).</small></p></section>
  <section><h2>İlerlemeyi başka cihaza taşı</h2><p>Bu cihazda kodu kopyala, öteki cihazda “Kodu yapıştır” düğmesine bas. İki cihazdaki yıldızlar birleşir, hiçbiri silinmez.</p><p>${dgm('Kodumu göster', 'kodver', 'sade')} ${dgm('Kodu yapıştır', 'kodal', 'sade')}</p></section>
  <section><h2>Ayarlar</h2><p>${dgm(S.oku ? 'Soruları otomatik okuma açık' : 'Soruları otomatik okuma kapalı', 'okuoto', 'sade seslidugme')} <span id="sifirla">${dgm('İlerlemeyi sıfırla', 'sifirla', 'sade')}</span></p></section></div>`);
}

/* ---------- Antrenman (konu anlatımı) ---------- */
function dersAc(id, i = 0) { yarimSakla('ders', id); S.oturum = { tur: 'ders', id, i, bitti: false }; kaydet(); dersCiz(); }
function dersCiz() {
  ekran = 'ders'; kabuk(true); const o = S.oturum, k = konuBul(o.id), n = k.ders.length, son = o.i >= n;
  if (son) {
    const d = kon(k.id), ilk = !d.a; if (ilk) { d.a = 1; S.jeton += 5; S.kazanc += 5; } o.bitti = true; kaydet();
    ciz(`${ustSerit(k.ad + ' antrenmanı', noktalar(n, n))}<section class="ders sonu"><div class="ders-tiko">${tiko('sevinc')}</div><div class="pano"><h1>Antrenman tamam!</h1>${ilk ? `<p class="kazanc">${jetonIk} 5 jeton kazandın.</p>` : ''}<h2>Kısaca</h2>${ozetHtml(k)}<div class="kanca">${ik('ampul', 26)}<p>${k.kanca}</p></div><p>Bu püf noktasını bir kez de kendi sesinle söyle. Sonra maça çık!</p><div class="yan-yana">${dgm('Maça çık', 'mac:' + k.id, 'ana')}${dgm('Kariyere dön', 'git:kariyer', 'sade')}</div></div></section>`, 'dolu'); SES.kupa(); return;
  }
  const a = k.ders[o.i], poz = ['anlat', 'selam', 'dusun', 'sut'][o.i % 4];
  ciz(`${ustSerit(k.ad + ' antrenmanı', noktalar(o.i, n))}<section class="ders"><div class="ders-tiko">${tiko(poz)}</div><div class="pano ${a.dene ? 'denli' : ''}"><div class="anlat"><div class="dbas"><h1>${a.b}</h1>${okuDugme()}</div><div class="anlatim">${a.ozet ? ozetHtml(k) : a.m}</div>${a.g && !a.ozet ? `<div class="gorsel">${a.g()}</div>` : ''}</div><div class="dene"></div></div></section>`, 'dolu');
  const D = ana.querySelector('.dene'), anlatim = () => seslendir(a.b + '. ' + a.m); ana.querySelector('[data-is=oku]')?.addEventListener('click', anlatim); if (S.oku) anlatim();
  const ileri = () => { sus(); o.i++; kaydet(); dersCiz(); }, dugme = y => { const b = el('button', { type: 'button', class: 'dgm ana ileri', onclick: ileri }, y); return b; };
  tusla = null;
  if (!a.dene) { D.append(el('div', { class: 'yan-yana' }, o.i ? el('button', { type: 'button', class: 'dgm sade', onclick: () => { o.i--; kaydet(); dersCiz(); } }, 'Geri') : null, dugme('Devam'))); D.querySelector('.ileri').focus({ preventScroll: true }); return; }
  const sor = () => {
    const q = a.dene(); let den = 0; D.replaceChildren(el('h2', {}, 'Şimdi sen dene'), el('p', { class: 'soru', html: q.s }), q.g ? el('div', { class: 'gorsel', html: q.g }) : '', el('div', { class: 'cevap' }), el('div', { class: 'geri', role: 'status' }));
    const C = D.querySelector('.cevap'), F = D.querySelector('.geri');
    const ar = ARAC[q.t](q, C, c => { if (C.dataset.k) return; const iyi = ar.dogru(c); den++; ar.isaretle(c, iyi); if (iyi) SES.gol(); else SES.direk();
      if (iyi || den > 1) { C.dataset.k = 1; if (!iyi) { ar.goster(); boslukDoldur(D, q); } else { ar.kilit?.(); kilitle(C); boslukDoldur(D, q); } F.className = 'geri ' + (iyi ? 'iyi' : 'ip'); F.innerHTML = `<b>${iyi ? R.sec(['Harika vuruş!', 'Tam isabet!', 'Bravo!']) : 'Çözüme birlikte bakalım.'}</b>${iyi || !q.ipucu ? '' : `<p>${buyukHarf(q.ipucu)}</p>`}<p>${buyukHarf(q.cozum)}</p>${!iyi && q.cg || ''}`; const b = dugme('Devam'); F.append(el('div', { class: 'yan-yana' }, b, el('button', { type: 'button', class: 'dgm sade', onclick: sor }, 'Bir tane daha'))); b.focus({ preventScroll: true }); tusla = null; gorun(F); }
      else { ar.temizle(); F.className = 'geri ip'; F.innerHTML = `<b>Direkten döndü. Bir daha dene!</b><p>${ipucuMetni(q, c)}</p>${q.ig || ''}`; gorun(F); } });
    tusla = ar.tus;
  };
  sor();
  D.append(); if (o.i) ana.querySelector('.dbas').prepend(el('button', { type: 'button', class: 'yuv', 'aria-label': 'Önceki adım', html: ik('geri'), onclick: () => { o.i--; kaydet(); dersCiz(); } }));
}
/* Yanlış cevabın nereden geldiğini bulur: unutulan elde, bozulmayan onluk, başka işlem, ara sonuç */
function yanlisNeden(q, v) {
  const d = q.d[0], S = q.is ? null : (duzMetin(q.s).match(/\d+/g) || []).map(Number); let is = q.is;
  if (!is && S.length === 2) { const [a, b] = S; is = a + b === d ? [a, '+', b] : a - b === d ? [a, '−', b] : a * b === d ? [a, '×', b] : a / b === d ? [a, '÷', b] : null; }
  if (!is) return (q.cozum.match(/= (?:<b>)?(\d+)/g) || []).slice(0, -1).some(x => +x.match(/\d+/)[0] === v) ? 'Bu ara sonuç, doğru buldun! Asıl soruya bir pas daha kaldı. ' : '';
  const [a, i, b] = is, bs = (n, k) => Math.floor(n / 10 ** k) % 10, KOL = [0, 1, 2], sayY = f => KOL.reduce((t, k) => t + f(k) * 10 ** k, 0), ne = { '+': 'toplama', '−': 'çıkarma', '×': 'çarpma', '÷': 'bölme' };
  const baska = i !== '+' && v === a + b ? 'toplama' : i !== '−' && v === Math.abs(a - b) ? 'çıkarma' : i !== '×' && v === a * b ? 'çarpma' : ''; if (baska) return `Sen ${baska} yapmışsın. Burada ${ne[i]} gerekiyor. `;
  if (i === '+' && v !== d && (v === sayY(k => (bs(a, k) + bs(b, k)) % 10) || [10, 100, 110].includes(d - v) && d !== sayY(k => (bs(a, k) + bs(b, k)) % 10))) return `<b>Eldeyi unutmuşsun.</b> 10’u geçen basamaktan sonraki basamağa 1 ekle. `;
  if (i === '−' && b > 9 && v === sayY(k => Math.abs(bs(a, k) - bs(b, k)))) return '<b>Üstteki rakam küçükse ters çıkarma yapma.</b> Yandan 1 onluk boz, sonra çıkar. ';
  if (i === '−' && b > 9 && [10, 100, 110].includes(v - d)) return '<b>Bozduğun basamağı 1 azaltmayı unutmuşsun.</b> ';
  if (i === '×' && a > 10 && b < 10 && v === sayY(k => bs(a, k) * b % 10)) return '<b>Eldeyi unutmuşsun.</b> Çarpımın onluğunu sonraki basamağa ekle. ';
  if (q.is && '+−'.includes(i) && String(v).length === String(d).length) { const k = KOL.find(k => bs(v, k) !== bs(d, k)); return ['<b>Birler basamağına</b> bir daha bak. ', '<b>Birler doğru!</b> Onlar basamağına bir daha bak. Elde ya da bozma var mı? ', '<b>Birler ve onlar doğru!</b> Yüzler basamağına bir daha bak. '][k] + (k ? '' : ' '); }
  return '';
}
function ipucuMetni(q, c) {
  const n = q.t === 'sayi' && q.d.length === 1 ? yanlisNeden(q, c[0]) : ''; if (n) return n + (q.is && /unutmuş|basama/i.test(n) && !/Birler basamağına<\/b>/.test(n) ? '' : q.ipucu);
  return teshis(q, c) + buyukHarf(q.ipucu);
}
/* Yanlış cevaba bakıp ne olduğunu söyler */
function teshis(q, c) {
  if (q.t !== 'sayi' || q.d.length > 1) return ''; const d = String(q.d[0]), v = String(c[0]);
  if (d !== v && d.length > v.length && d.replace(/0/g, '') === v.replace(/0/g, '')) return 'Boş basamağa 0 yazmayı unutma! '; if (d.length > 1 && d.length === v.length && [...d].sort().join('') === [...v].sort().join('')) return 'Rakamlar doğru, yerlerini bir daha düşün. ';
  if (Math.abs(q.d[0] - c[0]) === 1 && q.d[0] > 9 && q.g && !q.is && /\bsay\b/i.test(q.ipucu)) return 'Çok yaklaştın! Bir kez daha say. '; return '';
}
const boslukDoldur = (k, q) => { const b = k.querySelector('.soru .bos'); if (b && (q.t === 'secim' || q.t === 'sayi' && q.d.length === 1)) { b.innerHTML = q.t === 'secim' ? q.o[q.d] : q.d[0]; b.classList.add('dolu'); } };
const gorun = e => e.scrollIntoView({ block: 'nearest', behavior: az.matches ? 'auto' : 'smooth' });
const noktalar = (i, n) => `<span class="ilerleme" role="img" aria-label="${n} adımdan ${Math.min(i + 1, n)}">${Array.from({ length: n }, (_, j) => `<i class="${j < i ? 'g' : j === i ? 's' : ''}"></i>`).join('')}</span>`;
const ustSerit = (b, sag) => `<header class="macust"><button type="button" class="yuv" data-is="cik" aria-label="Çık">${ik('kapat')}</button><b>${b}</b>${sag}${sesDugme()}</header>`;
const okuDugme = () => `<button type="button" class="yuv okub" data-is="oku" aria-label="Sesli oku" title="Sesli oku">${ik('oku', 20)}<b>Oku</b></button>`;

/* ---------- Maç ---------- */
let tusla = null, bekle = false;
function macBas(tur, x) { SES.duduk(); oturumAc(tur, x); macKur(); }
function macKur() {
  ekran = 'mac'; kabuk(true); const o = S.oturum, ad = o.tur === 'mac' ? konuBul(o.id).ad : o.tur === 'kupa' ? LIG[o.lig].kupa + ' finali' : TUR[o.tur];
  ciz(`<header class="macust"><button type="button" class="yuv" data-is="cik" aria-label="Maçtan çık">${ik('kapat')}</button><b>${ad}</b><span class="toplar" role="img"></span><span class="golsay"><b>0</b> gol</span>${o.toplam ? '' : dgm('Bitir', 'bitir', 'sade kucuk')}${sesDugme()}</header>
  <section class="mac"><div class="kale" aria-hidden="true"><div class="kale-ic"><img class="fon" src="img/st_kale${S.stat === 'gunduz' ? '' : '_' + S.stat}.webp" alt=""><div class="kaleci"><img src="img/ayi_hazir.webp" alt=""></div><i class="golge"></i>${topG(S.top, 0, 'sut-top')}</div><canvas class="tiko" width="1" height="1"></canvas><strong class="golyazi">GOL!</strong></div>
  <div class="saha"><div class="soruk"></div></div></section>`, 'dolu macekran');
  ['ayi_dal', 'ayi_uzgun'].forEach(yukle); soruCiz();
}
function ustGuncelle() {
  const o = S.oturum, t = ana.querySelector('.toplar'); if (!t) return; const n = o.toplam ? o.toplam + Math.max(0, o.sonuc.length + o.ek.length + (o.cevaplandi ? 0 : 1) - o.toplam) : 0;
  t.innerHTML = n ? Array.from({ length: n }, (_, i) => `<i class="${i < o.sonuc.length ? 'r' + o.sonuc[i] : i === o.sonuc.length ? 's' : ''}"></i>`).join('') : `${o.sonuc.length} şut`; t.setAttribute('aria-label', `${o.sonuc.length} şut çekildi`);
  ana.querySelector('.golsay b').textContent = o.sonuc.filter(Boolean).length;
}
const macPoz = p => { const c = ana.querySelector('.kale .tiko'); if (c) tikoCiz(c, p); };
function soruCiz() {
  const o = S.oturum, q = o.q; bekle = false; ustGuncelle(); topSifirla(); macPoz('dusun');
  const K = ana.querySelector('.soruk'), ek = o.toplam && o.sonuc.length >= o.toplam;
  K.innerHTML = `<div class="sorubas"><small>${ek ? 'Uzatma: benzer bir şut daha' : o.toplam ? `${o.sonuc.length + 1}. şut` : `${o.sonuc.length + 1}. şut`}${o.tur !== 'mac' && o.kid !== 'carpim' ? ` · ${konuBul(o.kid).ad}` : ''}</small>${okuDugme()}</div><p class="soru">${q.s}</p>${q.yan ? '<div class="yanyana">' : ''}${q.g ? `<div class="gorsel">${q.g}</div>` : ''}<div class="cevap"></div>${q.yan ? '</div>' : ''}<div class="geri" role="status"></div>`;
  ana.querySelector('.saha').scrollTop = 0; if (innerWidth < 900) scrollTo(0, 0);
  const C = K.querySelector('.cevap'), F = K.querySelector('.geri'), oku = () => q.ing ? seslendir(q.en || q.s, q.en ? 'en' : 'tr') : seslendir(q.s + (q.t === 'secim' && !q.o.some(x => /<svg|para/.test(x)) ? '. ' + q.o.join(', ') : '')); K.querySelector('[data-is=oku]').addEventListener('click', oku); if (S.oku || q.dinle && okuyabilir('en')) oku();
  const ar = ARAC[q.t](q, C, c => {
    if (bekle) return; const iyi = ar.dogru(c), r = cevapla(iyi); sus(); ar.isaretle(c, iyi); ustGuncelle();
    if (r === 'direk') { bekle = true; F.className = 'geri ip'; F.innerHTML = `<b>${R.sec(['Direkten döndü!', 'Direğe çarptı!'])} Top hâlâ sende.</b><p>${ipucuMetni(q, c)}</p>${q.ig || ''}`; macPoz('anlat'); sutOynat(false).then(topSifirla); setTimeout(() => { bekle = false; ar.temizle(); }, 500); gorun(F); return; }
    bekle = true; tusla = null; if (!iyi) ar.goster(); else ar.kilit?.(); kilitle(C); boslukDoldur(K, q);
    const bas = r === 'gol' ? (o.seri >= 3 ? `${o.seri} gol üst üste!` : R.sec(['Gol! Tam köşeye.', 'Gol! Harika vuruş.', 'Gol! Tribünler ayakta.', 'Gol! Aklını kullandın.'])) : r === 'ikinci' ? R.sec(['Dönen topu tamamladın, gol!', 'Pes etmedin, gol!']) : 'Kaleci tuttu. Çözüme birlikte bakalım.';
    F.className = 'geri ' + (iyi ? 'iyi' : 'ip'); F.innerHTML = `<b>${bas}</b>${iyi ? '' : `${q.t === 'sayi' ? `<p>Senin cevabın: <s>${q.saat ? c.map(x => String(x).padStart(2, '0')).join(':') : c.join(q.kesir ? '/' : ' ve ')}</s></p>` : ''}${q.ipucu ? `<p>${buyukHarf(q.ipucu)}</p>` : ''}`}<p>${buyukHarf(q.cozum)}</p>${!iyi && (q.cg || q.ig) || ''}`;
    const b = el('button', { type: 'button', class: 'dgm ana ileri', onclick: () => { sus(); ilerle() ? sonucCiz() : soruCiz(); } }, o.toplam && o.sonuc.length >= o.toplam && !o.ek.length ? 'Maçı bitir' : 'Sıradaki şut'); F.append(b); if (!iyi && o.kid !== 'carpim') F.append(el('button', { type: 'button', class: 'dgm sade', 'data-is': 'ozet:' + o.kid, style: 'margin-left:12px' }, 'Konu özetine bak')); b.focus({ preventScroll: true }); gorun(F);
    if (iyi) { macPoz('sevinc'); sutOynat(true); } else { macPoz('anlat'); sutOynat(false, true); }
  });
  tusla = ar.tus;
}
const kaleci = p => { const i = ana.querySelector('.kaleci img'); if (i) i.src = `img/ayi_${p}.webp`; };
function topSifirla() { const t = ana.querySelector('.sut-top'), k = ana.querySelector('.kaleci'), g = ana.querySelector('.golge'); if (!t) return;[t, k, g].forEach(x => x.getAnimations().forEach(a => a.cancel())); t.classList.remove('don'); k.className = 'kaleci'; kaleci('hazir'); ana.querySelector('.golyazi').classList.remove('v'); }
function sutOynat(gol, tutus) {
  const t = ana.querySelector('.sut-top'), k = ana.querySelector('.kaleci'), g = ana.querySelector('.golge'); if (!t) return Promise.resolve(); topSifirla(); SES.vur();
  const W = ana.querySelector('.kale-ic').clientWidth, sag = Math.random() < .5, ust = Math.random() < .5, yon = sag ? 1 : -1, H = W * .75;
  const x = tutus ? W * .285 * yon : W * (gol ? .27 : sag ? .352 : -.355) * (gol ? yon : 1), y = tutus ? -H * .45 : gol ? -H * (ust ? .49 : .31) : -H * .4, s = .42;
  k.classList.add('dal', gol ? (sag ? 'sol' : 'sag') : (sag ? 'sag' : 'sol')); kaleci('dal'); const kx = W * .17 * (gol ? -yon : yon);
  if (az.matches) { t.style.transform = ''; if (gol) { ana.querySelector('.golyazi').classList.add('v'); SES.gol(); } else SES.direk(); return Promise.resolve(); }
  t.classList.add('don'); g.animate([{ opacity: .35 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
  k.animate([{ transform: 'none' }, { transform: `translate(${kx}px,${-H * .05}px)` }], { duration: 380, delay: 130, easing: 'cubic-bezier(.2,.8,.4,1)', fill: 'both' });
  const son = `translate(${x}px,${y}px) scale(${s})`, a = t.animate([{ transform: 'none' }, { transform: `translate(${x * .6}px,${y * 1.05}px) scale(.62)`, offset: .6 }, { transform: son }], { duration: 480, easing: 'cubic-bezier(.25,.6,.5,1)', fill: 'forwards' });
  return a.finished.then(() => {
    if (gol) { SES.gol(); golKutla(ana.querySelector('.kale')); ana.querySelector('.golyazi').classList.add('v'); t.classList.remove('don'); t.animate([{ transform: son }, { transform: `translate(${x}px,${-H * .265}px) scale(${s})` }], { duration: 420, easing: 'cubic-bezier(.5,0,.8,1)', fill: 'forwards' }); kaleci('uzgun'); k.className = 'kaleci uzgun'; k.getAnimations().forEach(z => z.cancel()); }
    else if (tutus) SES.tik(); else { SES.direk(); return t.animate([{ transform: son }, { transform: `translate(${x * .4}px,${-H * .1}px) scale(.8)`, offset: .6 }, { transform: 'none' }], { duration: 620, easing: 'ease-out', fill: 'forwards' }).finished; }
  }).catch(() => { });
}
/* Seçilen gol kutlaması; yazı her zaman çıkar */
function golKutla(kap) {
  if (S.gol === 'yazi' || az.matches) return; const n = { konfeti: 36, yildiz: 22, tuy: 18, fisek: 40 }[S.gol], k = el('div', { class: 'kutla ' + S.gol, 'aria-hidden': 'true' });
  for (let i = 0; i < n; i++) { const a = i % 20 / 20 * 6.283, r = 90 + i % 3 * 25; k.append(el('i', { style: `--x:${R.int(2, 96)}%;--g:${R.int(0, 9) / 10}s;--d:${R.int(-60, 60)}px;--fx:${Math.round(Math.cos(a) * r)}px;--fy:${Math.round(Math.sin(a) * r)}px;--px:${i < 20 ? 30 : 70}%;--py:${i < 20 ? 30 : 22}%;--b:${i < 20 ? 0 : .35}s;--r:${R.sec(S.gol === 'konfeti' || S.gol === 'fisek' ? ['#ffc928', '#e0301e', '#2f8cf0', '#fff', '#17263b'] : ['#ffc928'])}` })); }
  kap.append(k); setTimeout(() => k.remove(), 3200);
}
function sonucCiz() {
  ekran = 'sonuc'; tusla = null; kabuk(true); document.body.classList.remove('macta'); const o = S.oturum, n = o.sonuc.length, gol = o.sonuc.filter(Boolean).length, ilk = o.sonuc.filter(x => x === 2).length; if (!n) { S.oturum = null; kaydet(); location.hash = 'stadyum'; git(); return; }
  const kz = o.kupa != null, L = o.lig != null ? LIG[o.lig] : null, finalKacti = (o.tur === 'kupa' || o.tur === 'buyuk') && !kz;
  const bas = kz ? (o.kupa % 10 === 4 ? `${DERSLER[o.brans || 'mat'].ad} büyük kupası senin!` : `${L.kupa} senin!`) : finalKacti ? (o.p >= .4 ? 'Kupaya yaklaştın' : 'Bu kupa biraz daha antrenman istiyor') : o.p >= .85 ? 'Muhteşem oynadın!' : o.p >= .62 ? 'Çok iyi maçtı!' : 'Emeğin için bravo!';
  const zayif = Object.entries(o.st).filter(([k, s]) => k !== 'carpim' && s.d < s.n).map(([k]) => k), sr = siradaki();
  SES.duduk(3); setTimeout(() => kz || o.p >= .85 ? SES.kupa() : SES.gol(), 900);
  ciz(`<section class="sonuc">${kz ? '<div class="konfeti" aria-hidden="true">' + Array.from({ length: 40 }, (_, i) => `<i style="--x:${R.int(0, 100)}%;--g:${R.int(0, 25) / 10}s;--r:${R.sec(['#ffc928', '#e0301e', '#2f8cf0', '#fff'])}"></i>`).join('') + '</div>' : ''}<div class="sonuc-tiko">${kz ? `<img src="img/kupa_${o.kupa % 10}.webp" alt="Kupa" class="kazanilan">` : ''}${tiko('sevinc')}</div>
  <article class="skor"><header><span>${TUR[o.tur]}</span><span>Maç sonu</span></header><h1>${bas}</h1><p class="sonuc-gol"><b>${gol}</b> gol <small>${n} şutta. ${ilk} tanesi ilk vuruşta.</small></p>${o.tur === 'mac' ? `<p>${yildizlar(o.yildiz, 46)}</p>` : ''}
  <p class="kazanc">${jetonIk} ${o.jeton + (o.bonus || 0)} jeton kazandın${o.bonus ? ` (${o.bonus} bonus)` : ''}.</p>
  <p>${finalKacti ? 'Kupa için şutların çoğunu ilk vuruşta gole çevirmelisin. Biraz antrenman yapıp yeniden dene.' : o.tur === 'mac' ? (o.yildiz < 3 ? 'Kaçan şutlardan da çok şey öğrendin. Yeniden oynarsan sorular değişir, daha çok yıldız alabilirsin.' : 'Birkaç gün sonra rövanşta karşılaşacaksın. Bakalım aklında kalmış mı?') : o.tur === 'rovans' ? 'Hatırladıkça bilgi kalıcı olur. Zor gelenler yakında yine gelecek.' : 'Biraz dinlen, su iç. Beyin de kas gibi dinlenirken güçlenir.'}</p>
  <div class="yan-yana">${o.tur === 'mac' && o.yildiz >= 2 && sr.id !== o.id ? dgm('Sıradaki: ' + sr.ad, 'konu:' + sr.id, 'ana') : dgm(o.tur === 'rovans' && !tekrarlar().length ? 'Isınma turu oyna' : 'Yeniden oyna', 'yeniden', 'ana')}${o.tur === 'mac' && o.yildiz < 2 ? dgm('Antrenmana dön', 'ders:' + o.id, 'sade') : o.tur === 'mac' && sr.id !== o.id ? dgm('Yeniden oyna', 'yeniden', 'sade') : finalKacti && zayif[0] ? dgm(konuBul(zayif[0]).ad + ' çalış', 'konu:' + zayif[0], 'sade') : ''}${dgm('Stadyuma dön', 'git:stadyum', 'sade')}</div></article></section>`, 'dolu');
}

/* ---------- Tıklamalar ---------- */
const IS = {
  ses() { S.ses = !S.ses; kaydet(); document.querySelectorAll('[data-is=ses]').forEach(b => b.outerHTML = sesDugme()); SES.tik(); },
  konu: id => konuPenceresi(id), kapat: pencereKapat, ders: id => { sus(); dersAc(id); }, mac: id => macBas('mac', { id }), isinma: () => macBas('isinma'), rovans: () => tekrarlar().length && macBas('rovans'), carpim: () => macBas('carpim'),
  kupa: i => macBas('kupa', { lig: +i }), buyuk: (d = 'mat') => macBas('buyuk', { brans: d }), brans: d => { S.brans = d; kaydet(); const y = scrollY; EKRAN[ekran]?.(); scrollTo(0, ekran === 'stadyum' ? 0 : y); ana.querySelector(`[data-is="brans:${d}"]`)?.focus({ preventScroll: true }); }, kartac: () => ekranKartlar(true), soyle: (...t) => seslendir(t.join(':'), 'en'), sinirsiz: id => macBas('serbest', { konular: [id], toplam: 0 }), ozel: i => macBas('serbest', { konular: OZEL.find(x => x[0] === i)[3], toplam: secili.n }),
  adet: n => { secili.n = +n; calisYenile(); }, zor: n => { secili.z = +n; calisYenile(); }, sec: id => { secili.k.has(id) ? secili.k.delete(id) : secili.k.add(id); calisYenile(); }, hepsi: l => { const L = ligKonu(+l), v = L.every(k => secili.k.has(k.id)); L.forEach(k => v ? secili.k.delete(k.id) : secili.k.add(k.id)); calisYenile(); },
  kendin: () => macBas('serbest', { konular: secili.k.size ? [...secili.k] : dersKonu(aktif()).map(k => k.id), toplam: secili.n, zor: secili.z }),
  bitir: () => { sus(); if (S.oturum.sonuc.length) { oturumBitir(); sonucCiz(); } else IS.cik(); }, cik: () => { sus(); tusla = null; location.hash === '#stadyum' ? git() : location.hash = 'stadyum'; }, git: h => { location.hash === '#' + h ? git() : location.hash = h; },
  devam: () => S.oturum.tur === 'ders' ? dersCiz() : (S.oturum.cevaplandi && ilerle() ? sonucCiz() : macKur()), birak: () => { S.oturum = null; kaydet(); git(); }, yeniden: () => { const o = S.oturum; o.tur === 'mac' ? macBas('mac', { id: o.id }) : o.tur === 'kupa' ? macBas('kupa', { lig: o.lig }) : o.tur === 'buyuk' ? macBas('buyuk', { brans: o.brans || 'mat' }) : o.tur === 'serbest' ? macBas('serbest', { konular: [...new Set(o.konular)], toplam: o.toplam, zor: o.zor }) : o.tur === 'rovans' && !tekrarlar().length ? macBas('isinma') : macBas(o.tur); },
  kartc: v => { if (v === 'x') { kd.acik = true; SES.tik(); return ekranKartlar(); } const n = kartAn(kd.d, kd.s[kd.i]), o = S.kartlar[n] || { b: 0 }, iyi = v === '1'; const b = iyi ? Math.min(5, o.b + 1) : 0; S.kartlar[n] = { b, t: gunEkle(iyi ? ARALIK[b - 1] : 1) }; if (iyi) kd.bil++; kd.i++; kd.acik = false; kaydet(); ekranKartlar(); },
  ozet: id => ozetPenceresi(id),
  raf: k => { rafAcik = k; ekranSoyunma(); ana.querySelector(`[data-is="raf:${k}"]`).focus({ preventScroll: true }); },
  al: (tur, k = '', onay) => {
    const [ad, f] = RAF[tur][k]; let m = '';
    if (f && !S.sahip.includes(sahipAd(tur, k))) {
      const M = document.getElementById('soymesaj'); if (['desen', 'bas', 'goz', 'boyun'].includes(tur)) tikoCiz(ana.querySelector('.fkart .tiko'), 'selam', { ...S, [tur]: k }); // önce üstünde dene
      if (S.jeton < f) { M.className = 'az'; M.textContent = `${ad} için ${f - S.jeton} jeton daha gerekiyor. Maç yaparak kazanabilirsin.`; gorun(M); return; }
      if (onay !== 'evet') { M.className = ''; M.innerHTML = `<b>${ad}</b> ${f} jeton. Alalım mı? ${dgm('Evet, al', `al:${tur}:${k}:evet`, 'ana kucuk')} ${dgm('Vazgeç', 'git:soyunma', 'sade kucuk')}`; gorun(M); return; }
      S.jeton -= f; S.sahip.push(sahipAd(tur, k)); SES.kupa(); m = 'Hayırlı olsun!';
    }
    S[tur] = k; kaydet(); if (tur === 'stat') statKur(); soyYenile(m); if (tur === 'gol') golKutla(document.body);
  },
  kodver: async () => {
    try { const k = await tasiKod(); pencere(`<h2>İlerleme kodun</h2><p>Kodun tamamını kopyala ve öteki cihaza gönder. Kodda oyuncu adı ve ilerleme bilgisi var, yalnız kendinle paylaş.</p><textarea class="kod" readonly aria-label="İlerleme kodu">${k}</textarea><p>${dgm('Kodu kopyala', 'kodkop', 'ana')}</p>`); } catch { pencere('<h2>Kod hazırlanamadı</h2><p>Tarayıcını güncelleyip yeniden dene.</p>'); }
  },
  kodkop: async () => { const a = document.querySelector('.kod'), b = document.querySelector('[data-is=kodkop]'); a.select(); try { await navigator.clipboard.writeText(a.value); b.textContent = 'Kopyalandı'; } catch { b.textContent = 'Seçildi, Ctrl + C ile kopyala'; } },
  kodal: () => { pencere(`<h2>Kodu yapıştır</h2><p>Öteki cihazda Rapor sayfasındaki “Kodumu göster” düğmesinden aldığın kodu buraya yapıştır.</p><textarea class="kod" aria-label="İlerleme kodu" placeholder="SO1-..."></textarea><p class="kodhata" role="alert"></p><p>${dgm('İlerlemeyi getir', 'kodyukle', 'ana')}</p>`); document.querySelector('.kod').focus(); },
  kodyukle: async () => { try { await tasiAl(document.querySelector('.kod').value); pencereKapat(); statKur(); location.hash === '#rapor' ? git() : location.hash = 'rapor'; } catch { document.querySelector('.kodhata').textContent = 'Bu kod eksik ya da hatalı. Kodun tamamını yeniden kopyala.'; } },
  okuoto: () => { S.oku = !S.oku; kaydet(); const y = scrollY; ekranRapor(); scrollTo(0, y); }, sifirla: () => { document.getElementById('sifirla').innerHTML = `Bütün yıldızlar, kupalar ve jetonlar silinir. ${dgm('Evet, sil', 'sil', 'tehlike')} ${dgm('Vazgeç', 'git:rapor', 'sade')}`; }, sil: () => { S = BOS_KAYIT(); kaydet(); ekranIlk(); }
};
function calisYenile() { const y = scrollY, a = document.activeElement?.dataset?.is; ekranCalisma(); scrollTo(0, y); a && ana.querySelector(`[data-is="${a}"]`)?.focus({ preventScroll: true }); }
document.addEventListener('pointerdown', e => { const b = e.target.closest('button,a,input'); if (b && !b.disabled && !b.matches('.sut-top')) SES.tus(b.dataset.is?.startsWith('al:tus:') ? b.dataset.is.slice(7) : undefined); }, true);
document.addEventListener('keydown', e => { if (!e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && ((tusla?.harf ? /^\p{L}$/u : /^[0-9a-eA-E]$/).test(e.key) && (tusla || /INPUT/.test(e.target.tagName)) || /^(Enter|Backspace| )$/.test(e.key) || /INPUT/.test(e.target.tagName) && e.key.length === 1 || tusla && /^Arrow/.test(e.key))) SES.tus(); }, true);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-is]'); if (!b || b.disabled) return; const [is, ...p] = b.dataset.is.split(':'); if (is === 'oku') return;
  if (['ders', 'mac', 'sinirsiz'].includes(is)) pencereKapat(); if (is === 'yeniden' || is === 'devam') pencereKapat(); IS[is]?.(...p);
});
ana.addEventListener('click', e => { const b = e.target.closest('button[data-renk]'); if (!b || ekran !== 'soyunma') return; S[b.dataset.alan] = b.dataset.renk; kaydet(); soyYenile(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') return pencereKapat(); if (e.ctrlKey || e.metaKey || e.altKey || !tusla || /INPUT/.test(e.target.tagName) || document.querySelector('.ortu') || bekle) return;
  const cvp = ana.querySelector('.cevap'), st = cvp?.querySelector('.sut'); if (e.key === 'Enter') { const h = e.target.closest?.('button'); if (h && !cvp?.contains(h)) return; if (h && st?.disabled) return; if (h?.matches('.sik')) return; }
  if ((tusla.harf && /^\p{L}$/u.test(e.key) || /^[0-9a-eA-E]$|^(Enter|Backspace|Tab|Arrow\w+)$/.test(e.key)) && (tusla(e.key) || /^(Enter|Backspace)$/.test(e.key))) e.preventDefault();
});

/* ---------- Yönlendirme ---------- */
const EKRAN = { kartlar: ekranKartlar, stadyum: ekranStadyum, kariyer: ekranKariyer, calisma: ekranCalisma, carpim: ekranCarpim, soyunma: ekranSoyunma, rapor: ekranRapor };
function git() { pencereKapat(); sus(); tusla = null; if (!S.basladi) return ekranIlk(); yarimGetir(); const h = location.hash.slice(1); ekran = EKRAN[h] ? h : 'stadyum'; kabuk(); EKRAN[ekran](); }
addEventListener('hashchange', git);
yerelOku(); statKur();
if (S.basladi && yarimMi(S.oturum) && location.hash !== '#stadyum') location.replace('#stadyum'); // yarım maç varsa kaldığı yer hatırlatılsın
git();
try { self.claude?.hot?.snapshot?.(() => ({ ekran })); } catch { }
bulutBagla(() => { statKur(); if (!['mac', 'ders', 'sonuc'].includes(ekran) && !(ekran === 'ilk' && !S.basladi)) git(); }); ttsBagla();
