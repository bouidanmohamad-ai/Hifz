/* If the site cannot start, say why on the page itself, so a screenshot is enough to find the cause. */
(function () {
  var shown = false;
  function stuck() { var a = document.getElementById('app'); var f = a && a.firstElementChild; return !!(f && f.tagName === 'P' && /^\s*(…|\.\.\.)\s*$/.test(f.textContent)); }
  function show(why) {
    if (shown || !stuck()) return; shown = true;
    var a = document.getElementById('app');
    a.innerHTML = '<div style="max-width:520px;margin:2rem auto;padding:1.2rem;border:1px solid #c9a24d;border-radius:14px;background:#fffaf0;color:#222;font:16px/1.6 sans-serif;text-align:center">' +
      '<p><b>The page could not start.</b> Please reload. If it happens again, send a screenshot of this box.</p>' +
      '<p dir="rtl"><b>تعذّر تشغيل الصفحة.</b> أعد تحميلها، وإن تكرّر الأمر أرسل لقطة شاشة لهذا المربع.</p>' +
      '<p style="font:13px monospace;word-break:break-word;color:#8a3b12" id="whybox"></p>' +
      '<button id="whyreload" style="padding:.5rem 1.2rem;border-radius:999px;border:0;background:#0f4c3a;color:#fff;font-size:1rem;cursor:pointer">Reload / أعد التحميل</button></div>';
    document.getElementById('whybox').textContent = why + ' | library: ' + (window.supabase ? 'loaded' : 'NOT loaded');
    document.getElementById('whyreload').addEventListener('click', function () { location.reload(); });
  }
  // A small problem while loading is often solved by itself a moment later. So wait, and speak up only if the page is really stuck.
  function later(why) { setTimeout(function () { show(why); }, window.supabase ? 10000 : 1500); }
  window.addEventListener('error', function (e) { later((e.message || 'error') + ' (' + String(e.filename || '').split('/').pop() + ':' + (e.lineno || '?') + ')'); });
  window.addEventListener('unhandledrejection', function (e) { later('promise: ' + String(e.reason && (e.reason.message || e.reason)).slice(0, 160)); });
  setTimeout(function () { show('still loading after 25 seconds'); }, 25000);
})();
