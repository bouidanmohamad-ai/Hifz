/* Set the theme and the language direction before the page paints, so nothing flashes. */
(function () {
  var d = document.documentElement;
  try {
    var t = localStorage.getItem('theme');
    if (!t) t = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    d.setAttribute('data-theme', t);
  } catch (e) {}
  try {
    var l = localStorage.getItem('lang') || navigator.language || '';
    if (/^"?ar/i.test(l)) { d.lang = 'ar'; d.dir = 'rtl'; }
  } catch (e) {}
})();
