<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Huffaz | حُفَّاظ</title>
  <meta name="description" content="Record your Quran memorization and get a teacher's green check. سجّل حفظك واحصل على اعتماد معلمك.">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Huffaz">
  <meta name="theme-color" content="#0f4c3a">
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <meta name="apple-mobile-web-app-title" content="Huffaz">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%20100'%20fill='none'%3E%3Crect%20x='8'%20y='8'%20width='84'%20height='84'%20rx='14'%20fill='%230f4c3a'/%3E%3Cg%20stroke='%23e5c46b'%20stroke-width='5'%3E%3Crect%20x='24'%20y='24'%20width='52'%20height='52'/%3E%3Crect%20x='24'%20y='24'%20width='52'%20height='52'%20transform='rotate(45%2050%2050)'/%3E%3C/g%3E%3Cg%20stroke='%23fff'%20stroke-width='5.5'%20stroke-linecap='round'%20stroke-linejoin='round'%3E%3Cpath%20d='M50%2037C43%2032%2032%2032%2025%2035V65C32%2062%2043%2062%2050%2067Z'/%3E%3Cpath%20d='M50%2037C57%2032%2068%2032%2075%2035V65C68%2062%2057%2062%2050%2067Z'/%3E%3C/g%3E%3C/svg%3E">
  <script>
    /* Set the theme before the page paints, so there is no flash. */
    (function () {
      try {
        var t = localStorage.getItem('theme');
        if (!t) t = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', t);
      } catch (e) {}
    })();
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Cairo:wght@600;700;800&family=Tajawal:wght@400;500;700&family=Scheherazade+New:wght@700&display=swap">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Cairo:wght@600;700;800&family=Tajawal:wght@400;500;700&family=Scheherazade+New:wght@700&display=swap" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Cairo:wght@600;700;800&family=Tajawal:wght@400;500;700&family=Scheherazade+New:wght@700&display=swap"></noscript>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <div class="shell">
    <aside id="side" aria-label="Menu"></aside>
    <div class="backdrop" id="backdrop"></div>
    <div class="content">
      <header id="top"></header>
      <main id="app"><p class="muted center">…</p>
        <noscript><p class="center">Huffaz — memorize the Quran with a teacher who listens. Please turn on JavaScript to use this site. | حُفَّاظ — يرجى تفعيل جافاسكربت لاستخدام الموقع.</p></noscript></main>
      <footer id="foot"></footer>
    </div>
  </div>
  <nav id="tabbar" class="tabbar" aria-label="Quick menu"></nav>

  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <script src="/app.js"></script>
</body>
</html>
