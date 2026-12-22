// Langue commune aux pages : ?l=en, #en, sinon la langue du navigateur. Les robots lisent le français.
const $ = s => document.querySelector(s);
const L = () => document.documentElement.lang === 'en' ? 1 : 0;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const DEFAUT = !/^fr/i.test(navigator.language) && !/bot|crawl|spider/i.test(navigator.userAgent);
function langue(en){
  document.documentElement.lang = en ? 'en' : 'fr';
  document.querySelectorAll('[data-en]').forEach(e => { e.fr ??= e.innerHTML; e.innerHTML = en ? e.dataset.en : e.fr; });
  document.querySelectorAll('a[data-p]').forEach(a => { a.base ??= a.getAttribute('href').split('#'); a.href = a.base[0] === 'index.html' && $('.scene') ? '#' + (a.base[1] || 'haut') : a.base[0] + (en === DEFAUT ? '' : en ? '?l=en' : '?l=fr') + (a.base[1] ? '#' + a.base[1] : ''); });
  $('#lang').textContent = en ? 'Français' : 'English';
  document.dispatchEvent(new Event('langue'));
}
addEventListener('DOMContentLoaded', () => {
  $('#lang').onclick = () => langue(!L());
  const l = new URLSearchParams(location.search).get('l');
  langue(l ? l === 'en' : location.hash === '#en' || DEFAUT);
});
