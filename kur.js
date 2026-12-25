/* Bilgisayara kurma düğmesi ve internetsiz çalışma */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
navigator.storage?.persist?.().catch(() => { });
addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); document.querySelector('.kurdgm')?.remove();
  const b = document.createElement('button'); b.type = 'button'; b.className = 'dgm ana kurdgm'; b.textContent = 'Bilgisayara kur';
  b.style.cssText = 'position:fixed;left:20px;bottom:20px;z-index:60';
  b.onclick = async () => { b.remove(); e.prompt(); }; document.body.append(b);
});
addEventListener('appinstalled', () => document.querySelector('.kurdgm')?.remove());
