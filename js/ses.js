/* Sesler: hepsi tarayıcıda üretilir. Okuma: Claude sesi varsa o, yoksa cihazın Türkçe sesi. */
let AC = null;
const ac = () => { if (!S.ses) return null; try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch { AC = null; } return AC; };
const nota = (f, t, s, g = .18, tip = 'sine') => { const a = ac(); if (!a) return; const o = a.createOscillator(), v = a.createGain(), n = a.currentTime + t; o.type = tip; o.frequency.setValueAtTime(f, n); v.gain.setValueAtTime(0, n); v.gain.linearRampToValueAtTime(g, n + .012); v.gain.exponentialRampToValueAtTime(.0008, n + s); o.connect(v).connect(a.destination); o.start(n); o.stop(n + s + .05); };
const gurultu = (t, s, g, f1, f2, q = .8) => { const a = ac(); if (!a) return; const n = a.currentTime + t, b = a.createBuffer(1, a.sampleRate * s, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const k = a.createBufferSource(), f = a.createBiquadFilter(), v = a.createGain(); k.buffer = b; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f1, n); f.frequency.linearRampToValueAtTime(f2, n + s); v.gain.setValueAtTime(0, n); v.gain.linearRampToValueAtTime(g, n + s * .25); v.gain.linearRampToValueAtTime(0, n + s); k.connect(f).connect(v).connect(a.destination); k.start(n); };
const SES = {
  vur: () => { const a = ac(); if (!a) return; const o = a.createOscillator(), v = a.createGain(), n = a.currentTime; o.frequency.setValueAtTime(170, n); o.frequency.exponentialRampToValueAtTime(48, n + .13); v.gain.setValueAtTime(.5, n); v.gain.exponentialRampToValueAtTime(.001, n + .17); o.connect(v).connect(a.destination); o.start(n); o.stop(n + .2); },
  gol: () => { gurultu(0, 1.7, .3, 700, 1100, .5); gurultu(.05, 1.4, .16, 1700, 2300, .7);[523, 659, 784, 1047].forEach((f, i) => nota(f, i * .09, .35, .12, 'triangle')); },
  direk: () => { nota(1240, 0, .5, .14, 'triangle'); nota(1870, 0, .3, .07); },
  duduk: (n = 1) => { for (let i = 0; i < n; i++) { const L = i === n - 1 ? .55 : .22; nota(2350, i * .32, L, .07, 'square'); nota(2440, i * .32, L, .06, 'square'); } },
  tik: () => nota(880, 0, .07, .05, 'triangle'),
  /* Tuş sesleri: kısa ve yumuşak; soyunma odasından seçilir */
  tus: (t = S.tus) => { if (t === 'yok') return; const a = ac(); if (!a) return; const n = a.currentTime, kay = (f1, f2, s, g, tip) => { const o = a.createOscillator(), v = a.createGain(); o.type = tip; o.frequency.setValueAtTime(f1, n); o.frequency.exponentialRampToValueAtTime(f2, n + s); v.gain.setValueAtTime(g, n); v.gain.exponentialRampToValueAtTime(.0008, n + s); o.connect(v).connect(a.destination); o.start(n); o.stop(n + s + .02); };
    if (t === 'top') kay(190, 70, .11, .34, 'sine'); else if (t === 'balon') kay(380, 980, .08, .13, 'sine'); else if (t === 'zil') { nota(1320, 0, .22, .07); nota(1980, 0, .14, .035); } else if (t === 'davul') { kay(120, 52, .16, .42, 'triangle'); gurultu(0, .06, .1, 900, 500); } else { gurultu(0, .03, .22, 2600, 1800, 1.4); kay(720, 420, .045, .1, 'triangle'); } },
  kupa: () => { [523, 523, 523, 698, 880, 784, 880, 1047].forEach((f, i) => nota(f, [0, .14, .28, .42, .7, .98, 1.12, 1.3][i], .5, .13, 'triangle')); gurultu(.3, 2.6, .28, 700, 1100, .5); }
};
let TTS = null, trSes = null, enSes = null;
const sesleriBul = () => { try { trSes = speechSynthesis.getVoices().find(v => /^tr/i.test(v.lang)) || null; const E = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); enSes = E.find(v => /^en[-_]GB/i.test(v.lang)) || E[0] || null; } catch { } };
try { sesleriBul(); speechSynthesis.addEventListener('voiceschanged', () => { sesleriBul(); sesSinif(); }); } catch { }
const okuyabilir = d => !!(TTS || (d === 'en' ? enSes : trSes));
const sesSinif = () => { document.body.classList.toggle('sesli', okuyabilir()); document.body.classList.toggle('sesli-en', okuyabilir('en')); };
async function ttsBagla() { try { TTS = await self.claude?.use?.('tts') || null; } catch { } sesSinif(); }
function sus() { try { TTS?.stop(); } catch { } try { speechSynthesis.cancel(); } catch { } }
function seslendir(m, dil = 'tr') {
  const en = dil === 'en', S1 = en ? enSes : trSes; m = en ? String(m).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : duzMetin(m); if (!m) return; sus();
  const yedek = () => { try { if (!S1) return; const u = new SpeechSynthesisUtterance(m); u.lang = en ? S1.lang : 'tr-TR'; u.voice = S1; u.rate = en ? .85 : .95; speechSynthesis.speak(u); } catch { } };
  if (S1 || !TTS) yedek(); else TTS.speak(m, { language: dil, rate: en ? .85 : .95 }).catch(e => { if (e?.code === 'not_granted') { TTS = null; sesSinif(); } });
}
