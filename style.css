/* =========================================================
   HifzReview — calm, modern, green and gold. Light + dark.
   Gold is used for hairlines and markers, never as a fill.
   ========================================================= */
:root {
  --fresh-bg: #d6efe2; --fresh-bd: #3e9b73; --fresh-ink: #0d4636;
  --aging-bg: #f6ecc9; --aging-bd: #d4aa3f; --aging-ink: #6b4d0a;
  --due-bg: #f9d9d5; --due-bd: #d4524a; --due-ink: #7d1d17;
  --bg: #f6f1e4;
  --surface: #fffcf5;
  --surface-2: #efe8d4;
  --ink: #14261f;
  --muted: #54665d;
  --line: #e3d9bd;
  --link: #0f4c3a;

  --primary: #0f4c3a;
  --primary-ink: #ffffff;
  --primary-hover: #0c3f31;

  --green: #166a49;
  --green-soft: #e0f2e9;
  --on-green: #ffffff;

  --gold: #b48a2c;
  --gold-soft: #f3ecd6;
  --gold-ink: #74540f;
  --gold-btn: #e0bc63;

  --amber: #9a5f12;
  --on-amber: #ffffff;
  --red: #b13a3a;
  --red-soft: #fae6e6;
  --on-red: #ffffff;
  --playing: #fbf5d9;

  --hero: linear-gradient(135deg, #0f4c3a 0%, #0a3529 100%);
  --hero-ink: #f3f7f4;
  --hero-muted: #c3d8cd;
  --hero-gold: #e5c46b;

  --font-ui: "IBM Plex Sans Arabic", system-ui, -apple-system, "Segoe UI", Roboto, Tahoma, sans-serif;
  --font-title: "Amiri", "IBM Plex Sans Arabic", Georgia, serif;
  --font-quran: "Amiri Quran", "Amiri", serif;
  color-scheme: light;
}

:root[data-theme="dark"] {
  --fresh-bg: #12392c; --fresh-bd: #52c795; --fresh-ink: #bff0d8;
  --aging-bg: #3a3216; --aging-bd: #d9b45a; --aging-ink: #f0dca0;
  --due-bg: #46201d; --due-bd: #e8736b; --due-ink: #ffc6bf;
  --bg: #0b1512;
  --surface: #111f1a;
  --surface-2: #182a23;
  --ink: #e6eee9;
  --muted: #9bada3;
  --line: #223730;
  --link: #7ad4ab;

  --primary: #52c795;
  --primary-ink: #06241a;
  --primary-hover: #6fd5a9;

  --green: #52c795;
  --green-soft: #12302a;
  --on-green: #06241a;

  --gold: #d9b45a;
  --gold-soft: #2a2512;
  --gold-ink: #e7cc86;
  --gold-btn: #e0bc63;

  --amber: #e3a94f;
  --on-amber: #2b1a05;
  --red: #f08a8a;
  --red-soft: #3a1c1c;
  --on-red: #2a0c0c;
  --playing: #26270f;

  --hero: linear-gradient(135deg, #0f3a2d 0%, #0a2a21 100%);
  --hero-ink: #eef5f0;
  --hero-muted: #b9cfc4;
  --hero-gold: #e0bc63;
  color-scheme: dark;
}

* { box-sizing: border-box; }
html { font-size: 17px; -webkit-text-size-adjust: 100%; }
body {
  margin: 0; background: var(--bg); color: var(--ink);
  font-family: var(--font-ui); line-height: 1.65;
  transition: background-color .2s, color .2s;
}
h1, h2, h3 { font-family: var(--font-title); font-weight: 700; line-height: 1.25; margin: 0 0 .5rem; }
a { color: var(--link); }
:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }
.center { text-align: center; }
.muted { color: var(--muted); }
.small { font-size: .85rem; }


/* ---------- shell: sidebar + top bar + content ---------- */
:root { --side-w: 264px; --side-bg: #0c3f31; --side-ink: #e8f1ec; --side-muted: #a9c6b9; --side-line: rgba(217,180,90,.28); }
.shell { display: flex; min-height: 100vh; }
.content { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.content main { width: 100%; max-width: 1080px; margin: 0 auto; padding: .4rem 1.4rem 3rem; flex: 1; }
#side {
  width: var(--side-w); flex: none; position: sticky; top: 0; height: 100vh; overflow-y: auto;
  display: flex; flex-direction: column; gap: 1rem; padding: 1.2rem 1rem 1.4rem; color: var(--side-ink);
  background:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64' fill='none' stroke='%23d9b45a' stroke-width='1' opacity='.55'%3E%3Crect x='18' y='18' width='28' height='28'/%3E%3Crect x='18' y='18' width='28' height='28' transform='rotate(45 32 32)'/%3E%3C/svg%3E") bottom/64px 64px repeat-x,
    var(--side-bg);
  background-size: 64px 64px, auto;
  -webkit-mask: none; border-inline-end: 1px solid var(--side-line);
}
#side::after { content: ""; position: absolute; inset: auto 0 0 0; height: 150px; pointer-events: none; background: linear-gradient(var(--side-bg), transparent 70%, transparent); display: none; }
.side-top { display: flex; align-items: center; justify-content: space-between; gap: .5rem; padding: .2rem .4rem .8rem; border-bottom: 1px solid var(--side-line); }
#side .brand { color: #fff; font-size: 1.45rem; }
#side .logo .ring { fill: transparent; stroke: var(--hero-gold); }
#side .logo .tick { stroke: var(--hero-gold); }
#side .sideclose { display: none; background: transparent; color: #fff; border-color: var(--side-line); }
#side nav { display: flex; flex-direction: column; gap: .2rem; flex: 1; }
#side nav a {
  display: flex; align-items: center; gap: .75rem; padding: .62rem .85rem; border-radius: 12px;
  color: var(--side-muted); text-decoration: none; font-weight: 500; border: 1px solid transparent;
}
#side nav a svg, .tabbar a svg { width: 20px; height: 20px; flex: none; }
#side nav a:hover { color: #fff; background: rgba(255,255,255,.07); }
#side nav a.active { color: #fff; background: rgba(217,180,90,.16); border-color: var(--side-line); }
#side nav a.active svg { color: var(--hero-gold); }
.side-bottom { display: flex; flex-direction: column; gap: .55rem; padding: 1rem .2rem 3.4rem; border-top: 1px solid var(--side-line); }
.side-bottom .btn { text-align: center; }
.side-bottom .btn.ghost { border-color: var(--side-line); }
.who { display: flex; align-items: center; gap: .65rem; min-width: 0; }
.whoname { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sidebtn { background: transparent; color: var(--side-ink); border-color: var(--side-line); border-radius: 10px; padding: .45rem .9rem; }
.sidebtn:hover { background: rgba(255,255,255,.08); }

header#top {
  position: sticky; top: 0; z-index: 30; display: flex; align-items: center; gap: .8rem;
  padding: .7rem 1.4rem; background: color-mix(in srgb, var(--bg) 88%, transparent);
  -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line);
}
.gsearch { flex: 1; max-width: 460px; display: flex; align-items: center; gap: .55rem; padding: 0 .95rem; border: 1px solid var(--line); background: var(--surface); border-radius: 999px; color: var(--muted); }
.gsearch svg { width: 18px; height: 18px; flex: none; }
.gsearch input { border: 0; background: transparent; box-shadow: none; padding: .55rem 0; min-width: 0; width: 100%; margin: 0; color: var(--ink); }
.gsearch input:focus { outline: none; }
.gsearch:focus-within { border-color: var(--gold); }
.hdrtools { display: flex; align-items: center; gap: .45rem; margin-inline-start: auto; }
.brand {
  display: flex; align-items: center; gap: .55rem; text-decoration: none; color: var(--ink);
  font-family: var(--font-title); font-weight: 700; font-size: 1.5rem; line-height: 1;
}
.logo .ring { fill: var(--gold-soft); stroke: var(--gold); }
.logo .tick { stroke: var(--primary); }
.btn.small { padding: .42rem 1.1rem; font-size: .95rem; }
.avatar { width: 2.2rem; height: 2.2rem; flex: none; display: grid; place-items: center; border-radius: 50%; background: var(--hero-gold); color: #2b2208; font-weight: 700; }
.iconbtn { width: 2.4rem; height: 2.4rem; padding: 0; display: grid; place-items: center; border-radius: 50%; border: 1px solid var(--line); background: var(--surface); color: var(--ink); }
.iconbtn svg { width: 20px; height: 20px; }
.langbtn { border: 1px solid var(--line); background: var(--surface); color: var(--ink); border-radius: 999px; padding: .35rem .95rem; font: inherit; font-weight: 500; cursor: pointer; white-space: nowrap; }
.menubtn { display: none; }
.backdrop { display: none; }
.tabbar { display: none; }
[id] { scroll-margin-top: 5rem; }

@media (max-width: 960px) {
  #side { position: fixed; z-index: 60; inset-block: 0; inset-inline-start: 0; transform: translateX(-102%); transition: transform .25s ease; width: min(84vw, 300px); }
  [dir="rtl"] #side { transform: translateX(102%); }
  body.navopen #side { transform: none; }
  #side .sideclose { display: grid; }
  .menubtn { display: grid; }
  .backdrop { position: fixed; inset: 0; z-index: 55; background: rgba(5,20,15,.55); }
  body.navopen .backdrop { display: block; }
  .content main { padding-inline: 1rem; }
  header#top { padding: .6rem 1rem; }
  .gsearch { max-width: none; }
  .hide-s { display: none; }
  body.hastab .content { padding-bottom: 4.4rem; }
  .tabbar {
    display: flex; position: fixed; z-index: 40; inset: auto 0 0 0; background: var(--surface); border-top: 1px solid var(--line);
    padding: .35rem .4rem calc(.35rem + env(safe-area-inset-bottom));
  }
  .tabbar a { flex: 1; display: flex; flex-direction: column; align-items: center; gap: .15rem; padding: .3rem .2rem; border-radius: 10px; color: var(--muted); text-decoration: none; font-size: .72rem; font-weight: 500; }
  .tabbar a.active { color: var(--primary); background: var(--gold-soft); }
}
@media (max-width: 560px) { #langbtn, .riwbtn { padding: .35rem .65rem; font-size: .85rem; } .hdrtools { gap: .3rem; } }

/* ---------- footer ---------- */
footer { margin-top: 3rem; border-top: 1px solid var(--line); background: var(--surface); color: var(--muted); }
.foot { max-width: 1080px; margin: 0 auto; padding: 2.2rem 1.4rem 1.2rem; display: grid; grid-template-columns: 1.6fr 1fr 1fr; gap: 2rem; }
.foot-brand p { margin: .6rem 0 0; max-width: 32ch; }
.foot .fh { margin: 0 0 .6rem; font-family: var(--font-ui); font-size: .95rem; color: var(--ink); }
.foot a:not(.brand) { display: block; color: var(--muted); text-decoration: none; padding: .15rem 0; }
.foot a:not(.brand):hover { color: var(--ink); text-decoration: underline; }
.credits { max-width: 1080px; margin: 0 auto; padding: 1rem 1.4rem 2.2rem; border-top: 1px solid var(--line); font-size: .82rem; }
@media (max-width: 640px) { .foot { grid-template-columns: 1fr 1fr; } .foot-brand { grid-column: 1 / -1; } }

/* ---------- buttons and inputs ---------- */
button, .btn {
  font: inherit; font-weight: 500; cursor: pointer; display: inline-block;
  border: 1px solid var(--line); background: var(--surface); color: var(--ink);
  border-radius: 999px; padding: .55rem 1.15rem; text-decoration: none;
  transition: background-color .15s, border-color .15s;
}
button:hover, .btn:hover { background: var(--surface-2); }
button.primary, .btn.primary { background: var(--primary); border-color: var(--primary); color: var(--primary-ink); }
button.primary:hover, .btn.primary:hover { background: var(--primary-hover); }
button.warn { background: var(--amber); border-color: var(--amber); color: var(--on-amber); }
button.danger { background: var(--red); border-color: var(--red); color: var(--on-red); }
.btn.gold { background: var(--gold-btn); border-color: var(--gold-btn); color: #2b2208; }
.btn.gold:hover { background: #ecd088; }
.btn.ghost { background: transparent; border-color: rgba(255, 255, 255, .45); color: var(--hero-ink); }
.btn.ghost:hover { background: rgba(255, 255, 255, .1); }
button:disabled { opacity: .5; cursor: not-allowed; }
input, select, textarea {
  font: inherit; width: 100%; padding: .65rem .8rem; color: var(--ink);
  border: 1px solid var(--line); border-radius: 10px; background: var(--surface);
}
input:focus, textarea:focus { border-color: var(--gold); }
#q { border-radius: 999px; padding: .75rem 1.2rem; }
label { display: block; margin: .85rem 0 .25rem; font-weight: 600; }
.row { display: flex; flex-wrap: wrap; gap: .6rem; align-items: center; }
.row > * { flex: 0 0 auto; }
.row .grow { flex: 1 1 200px; }

/* ---------- cards and messages ---------- */
.card { background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 1.1rem 1.3rem; margin: .9rem 0; }
.authbox { max-width: 420px; margin: 2rem auto; }
.authbox h2 { font-size: 1.7rem; }
.msg { padding: .65rem .9rem; border-radius: 10px; margin: .8rem 0; }
.msg.err { background: var(--red-soft); color: var(--red); }
.msg.ok { background: var(--green-soft); color: var(--green); }

/* ---------- home: hero ---------- */
.hero {
  position: relative; overflow: hidden;
  display: grid; grid-template-columns: 1.15fr .85fr; gap: 1.6rem; align-items: center;
  background: var(--hero); color: var(--hero-ink);
  border-radius: 20px; padding: 2.1rem; margin: 1rem 0 1.8rem;
}
.hero > * { position: relative; z-index: 1; }
.hero::after {
  content: ""; position: absolute; inset-inline-end: -70px; bottom: -80px; width: 280px; height: 280px;
  opacity: .1; pointer-events: none;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='none' stroke='%23e5c46b' stroke-width='1.4'%3E%3Crect x='18' y='18' width='64' height='64'/%3E%3Crect x='18' y='18' width='64' height='64' transform='rotate(45 50 50)'/%3E%3Crect x='32' y='32' width='36' height='36'/%3E%3Crect x='32' y='32' width='36' height='36' transform='rotate(45 50 50)'/%3E%3C/svg%3E") no-repeat center / contain;
}
.hero h1 { font-size: clamp(1.9rem, 5vw, 2.75rem); margin: 0 0 .7rem; color: var(--hero-ink); }
.hero p { margin: 0 0 1.3rem; color: var(--hero-muted); max-width: 36ch; }
.hero .actions { display: flex; flex-wrap: wrap; gap: .6rem; }
.hero.compact { grid-template-columns: 1fr; padding: 1.7rem 2.1rem; }
.hero.compact p { margin-bottom: .2rem; max-width: none; }
.quranbar { height: 8px; border-radius: 99px; background: rgba(255, 255, 255, .16); overflow: hidden; margin: 1rem 0 .55rem; }
.quranbar i { display: block; height: 100%; border-radius: inherit; background: var(--hero-gold); }

/* the sample: an ayah carrying a teacher's green check */
.sample {
  text-align: center; padding: 1.3rem 1.2rem 1.1rem; border-radius: 16px;
  border: 1px solid rgba(229, 196, 107, .5); background: rgba(255, 255, 255, .05);
}
.sample .quran {
  font-family: var(--font-quran); font-size: clamp(1.9rem, 5vw, 2.5rem); line-height: 2.1;
  direction: rtl; color: #f7f4e8;
}
.sample .ref { color: var(--hero-muted); font-size: .88rem; margin-top: .1rem; }
.sample .verified {
  display: inline-flex; align-items: center; gap: .5rem; margin-top: .8rem;
  padding: .3rem .9rem .3rem .5rem; border-radius: 999px;
  background: rgba(82, 199, 149, .16); color: #7fdcb2; font-weight: 600; font-size: .92rem;
}

/* how it works: a real sequence, so numbered */
.steps {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 1.3rem 1.6rem;
  list-style: none; margin: 0 0 1.6rem; padding: 0;
}
.steps li { border-top: 1px solid var(--line); padding-top: .8rem; }
.steps b {
  display: inline-grid; place-items: center; width: 1.8rem; height: 1.8rem; margin-bottom: .45rem;
  border: 1.5px solid var(--gold); border-radius: 50%; color: var(--gold-ink); font-size: .88rem;
}
.steps h3 { font-size: 1.25rem; margin-bottom: .15rem; }
.steps p { margin: 0; color: var(--muted); font-size: .95rem; }

.sectionhead { margin: 1.8rem 0 .8rem; }
.sectionhead h2 { font-size: 1.7rem; margin: 0; }

/* ---------- surah list ---------- */
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: .6rem; margin-top: .9rem; }
.surah {
  display: flex; align-items: center; gap: .8rem; padding: .7rem .9rem;
  background: var(--surface); border: 1px solid var(--line); border-radius: 14px;
  text-decoration: none; color: inherit; transition: border-color .15s;
}
.surah:hover { border-color: var(--gold); }
.surah.done { border-color: var(--green); background: var(--green-soft); }
.surah .num {
  flex: none; width: 2.35rem; height: 2.35rem; display: grid; place-items: center;
  border: 1.5px solid var(--gold); border-radius: 50%; color: var(--gold-ink); font-weight: 600; font-size: .85rem;
}
.surah .names { flex: 1; min-width: 0; }
.surah .ar { font-family: var(--font-title); font-size: 1.4rem; line-height: 1.35; }
.surah .en { font-size: .82rem; color: var(--muted); }
.bar { display: block; height: 4px; margin-top: .4rem; border-radius: 99px; background: var(--line); overflow: hidden; }
.bar i { display: block; height: 100%; background: var(--green); border-radius: inherit; }
.check {
  flex: none; width: 1.75rem; height: 1.75rem; display: grid; place-items: center;
  border-radius: 50%; background: var(--green); color: var(--on-green); font-weight: 700; font-size: .95rem;
}
.progress { font-size: .78rem; color: var(--green); white-space: nowrap; font-weight: 600; }

/* ---------- reading page ---------- */
.backlink { display: inline-block; margin: .5rem 0 0; color: var(--muted); text-decoration: none; }
.backlink:hover { color: var(--ink); }
.surahhead { text-align: center; padding: .8rem 0 .4rem; }
.surahhead h1 { font-size: clamp(2.3rem, 7vw, 3.2rem); margin: 0; }
.surahhead .meta { color: var(--muted); }
.basmala { font-family: var(--font-quran); font-size: 1.9rem; text-align: center; margin: .6rem 0 1rem; color: var(--gold-ink); }
.ayah {
  display: flex; gap: .9rem; align-items: flex-start; padding: 1rem .4rem;
  border-bottom: 1px solid var(--line); border-radius: 8px; transition: background-color .2s;
}
.ayah:last-child { border-bottom: 0; }
.ayah.playing { background: var(--playing); }
.ayah .tools { display: flex; flex-direction: column; align-items: center; gap: .4rem; flex: none; width: 2.7rem; }
.ayah .tools .n {
  min-width: 1.95rem; height: 1.95rem; padding: 0 .3rem; display: grid; place-items: center;
  border: 1.5px solid var(--gold); border-radius: 50%; color: var(--gold-ink); font-size: .8rem; font-weight: 600;
}
.ayah .tools button {
  width: 2.1rem; height: 2.1rem; padding: 0; display: grid; place-items: center;
  border-radius: 50%; font-size: .75rem; line-height: 1;
}
.ayah.ok .tools::after { content: "✓"; color: var(--green); font-weight: 700; }
.ayah .body { flex: 1; min-width: 0; }
.ayah .quran {
  font-family: var(--font-quran); font-size: clamp(1.7rem, 4.2vw, 2.15rem);
  line-height: 2.25; direction: rtl; text-align: right;
}
.ayah .trans { color: var(--muted); direction: ltr; text-align: left; font-size: .95rem; margin-top: 0; }

/* ---------- recorder ---------- */
.recpanel { border-color: var(--gold); }
.recpanel h3 { font-size: 1.4rem; }
#recbtn { min-width: 12rem; padding: .75rem 1.4rem; }
#recbtn.recording { background: var(--red); border-color: var(--red); color: var(--on-red); }
.recdot { display: inline-block; width: .8rem; height: .8rem; background: var(--red); border-radius: 50%; margin-inline-end: .4rem; animation: pulse 1s infinite; }
@keyframes pulse { 50% { opacity: .25; } }

/* ---------- recordings and review ---------- */
.badge { display: inline-block; padding: .15rem .75rem; border-radius: 999px; font-size: .85rem; font-weight: 600; }
.badge.pending { background: var(--gold-soft); color: var(--gold-ink); }
.badge.approved { background: var(--green-soft); color: var(--green); }
.badge.retry { background: var(--red-soft); color: var(--red); }
.rec h3 { font-size: 1.3rem; margin: 0 0 .2rem; }
.rec audio { width: 100%; margin: .5rem 0; }
.rec .quran-snip {
  font-family: var(--font-quran); direction: rtl; text-align: right; font-size: 1.45rem; line-height: 2.1;
  background: var(--surface-2); border-radius: 10px; padding: .5rem .9rem; margin: .5rem 0; max-height: 11rem; overflow: auto;
}
.note { background: var(--surface-2); border-radius: 10px; padding: .5rem .8rem; margin-top: .5rem; }
.tabs { display: flex; gap: .5rem; margin: 1rem 0; }
.tabs button.active { background: var(--primary); color: var(--primary-ink); border-color: var(--primary); }

/* ---------- privacy page ---------- */
.card h3 { font-size: 1.25rem; margin: 1.3rem 0 .2rem; }
.card ul { margin: .3rem 0; padding-inline-start: 1.3rem; }

/* ---------- small screens ---------- */
@media (max-width: 760px) {
  .hero { grid-template-columns: 1fr; padding: 1.6rem 1.3rem; }
  .hero.compact { padding: 1.4rem 1.3rem; }
}
@media (max-width: 520px) {
  html { font-size: 16px; }
  .ayah .quran { font-size: 1.65rem; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}

/* teacher: students dashboard */
.stulist { display: grid; gap: .6rem; margin-top: .5rem; }
.card.stu { display: flex; align-items: center; gap: 1rem; width: 100%; margin: 0; text-align: start; cursor: pointer; font: inherit; color: inherit; }
.card.stu:hover { border-color: var(--primary); }
.card.stu:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
.stuname { font-weight: 600; font-size: 1.05rem; }
.stunum { display: flex; flex-direction: column; align-items: center; min-width: 4.5rem; text-align: center; }
.stunum b { font-size: 1.25rem; color: var(--primary); }
.stunum span { font-size: .75rem; color: var(--muted); }
.stunum.hot b { color: #b8741a; }
@media (max-width: 520px) { .card.stu { flex-wrap: wrap; } .card.stu .grow { flex-basis: 100%; } .stunum { align-items: flex-start; text-align: start; } }
.card.stu .grow { flex: 1 1 auto; min-width: 0; }

.rec button.danger { margin-top: .4rem; background: transparent; color: var(--red); border-color: var(--red); }
.rec button.danger:hover { background: var(--red); color: var(--on-red); }

/* ---------- home: visitor page extras ---------- */
body::before {
  content: ""; position: fixed; inset: 0; z-index: -1; pointer-events: none; opacity: .09;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72' fill='none' stroke='%23b48a2c' stroke-width='1'%3E%3Crect x='20' y='20' width='32' height='32'/%3E%3Crect x='20' y='20' width='32' height='32' transform='rotate(45 36 36)'/%3E%3C/svg%3E");
  -webkit-mask-image: linear-gradient(#000, transparent 75%); mask-image: linear-gradient(#000, transparent 75%);
}
.hero .trust { margin-top: 1.1rem; font-size: .88rem; color: var(--hero-muted); max-width: 40ch; }
.sample .wave { color: var(--hero-gold); opacity: .85; margin: .9rem auto .2rem; max-width: 220px; }
.sample .tnote {
  margin: .7rem auto 0; max-width: 26ch; padding: .55rem .9rem; border-radius: 12px;
  background: rgba(255, 255, 255, .08); color: #eef5f0; font-size: .92rem; line-height: 1.5;
}
.why { margin: .4rem 0 1.4rem; padding: 1.3rem 1.5rem; border-inline-start: 3px solid var(--gold); background: var(--surface); border-radius: 4px 14px 14px 4px; }
[dir="rtl"] .why { border-radius: 14px 4px 4px 14px; }
.why h2 { font-size: 1.5rem; margin-bottom: .3rem; }
.why p { margin: 0; color: var(--muted); max-width: 62ch; }
.chips { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .8rem; }
.chip { border-radius: 999px; padding: .35rem 1rem; font-size: .92rem; }
.chip.active { background: var(--primary); color: var(--primary-ink); border-color: var(--primary); }
.faq { margin: 2rem 0 1rem; }
.faq details { border-top: 1px solid var(--line); padding: .8rem 0; }
.faq details:last-child { border-bottom: 1px solid var(--line); }
.faq summary { cursor: pointer; font-weight: 600; list-style-position: inside; }
.faq details p { margin: .5rem 0 0; color: var(--muted); max-width: 62ch; }

/* ---------- the living map ---------- */
.legend { display: flex; flex-wrap: wrap; gap: .5rem 1.2rem; margin: .6rem 0 1rem; font-size: .9rem; color: var(--muted); }
.legend span { display: inline-flex; align-items: center; gap: .4rem; }
.dot { width: .8rem; height: .8rem; border-radius: 4px; border: 1.5px solid var(--line); display: inline-block; }
.dot.fresh { background: var(--fresh-bg); border-color: var(--fresh-bd); }
.dot.aging { background: var(--aging-bg); border-color: var(--aging-bd); }
.dot.due { background: var(--due-bg); border-color: var(--due-bd); }
.mapsum { font-weight: 600; margin: 0 0 1rem; }
.tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); gap: .5rem; }
.tile {
  position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .1rem;
  min-height: 78px; padding: .5rem .3rem .7rem; border-radius: 12px; text-decoration: none;
  border: 1.5px solid var(--line); background: var(--surface); color: var(--muted);
}
.tile:hover { transform: translateY(-2px); }
.tile .tnum { font-size: .72rem; opacity: .8; }
.tile .tname { font-family: var(--font-quran); font-size: 1.15rem; line-height: 1.5; text-align: center; }
.tile .tbar { position: absolute; inset-inline: 10px; bottom: 6px; height: 3px; border-radius: 3px; background: rgba(0, 0, 0, .08); overflow: hidden; }
.tile .tbar i { display: block; height: 100%; background: currentColor; opacity: .7; }
.tile.fresh { background: var(--fresh-bg); border-color: var(--fresh-bd); color: var(--fresh-ink); }
.tile.aging { background: var(--aging-bg); border-color: var(--aging-bd); color: var(--aging-ink); }
.tile.due { background: var(--due-bg); border-color: var(--due-bd); color: var(--due-ink); }
.tile.none .tbar { display: none; }
.duelink { display: inline-block; margin-top: .3rem; color: var(--hero-gold); font-weight: 600; }
.duebanner { margin: .2rem 0 .8rem; padding: .6rem .9rem; border-radius: 10px; background: var(--due-bg); border: 1px solid var(--due-bd); color: var(--due-ink); font-size: .95rem; }
@media (prefers-reduced-motion: reduce) { .tile:hover { transform: none; } }

.reciterbox { max-width: 360px; margin: 0 auto 1rem; text-align: start; }
.reciterbox label { display: block; font-size: .9rem; color: var(--muted); margin-bottom: .25rem; }
.reciterbox select { width: 100%; }
.reciterbox .small { margin-top: .4rem; min-height: 1.2em; }

/* ---------- Warsh text ---------- */
@font-face {
  font-family: 'warsh10';
  src: url('https://cdn.jsdelivr.net/gh/thetruetruth/quran-data-kfgqpc@281dbbe8eed1370daa5a023b6cd81655cbfd6473/warsh/font/warsh.10.woff2') format('woff2');
  font-display: swap;
}
.quran.warsh, .quran-snip.warsh, .basmala.warsh { font-family: 'warsh10', var(--font-quran); }
.badge.rw { background: var(--gold-soft); color: var(--gold-ink); }
@media (max-width: 520px) { .hdrtools { flex-wrap: wrap; } }

/* ---------- home: features and call to action ---------- */
.features { margin-top: 2.2rem; }
.featgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 1rem; }
.feat { background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 1.3rem 1.2rem; }
.feat h3 { font-size: 1.2rem; margin: .8rem 0 .25rem; }
.feat p { margin: 0; color: var(--muted); font-size: .95rem; }
.ficon { width: 2.8rem; height: 2.8rem; display: grid; place-items: center; border-radius: 12px; background: var(--gold-soft); color: var(--gold-ink); }
.ficon svg { width: 1.5rem; height: 1.5rem; }
.cta {
  margin: 2.6rem 0 0; padding: 1.8rem 2rem; border-radius: 20px; background: var(--hero); color: var(--hero-ink);
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.2rem;
}
.cta h2 { color: var(--hero-ink); margin: 0 0 .2rem; font-size: 1.7rem; }
.cta p { margin: 0; color: var(--hero-muted); }

/* ---------- reading page ---------- */
.surahhead {
  position: relative; background: var(--surface); border: 1px solid var(--line); border-radius: 20px;
  padding: 1.6rem 1rem 1.2rem; margin: .4rem 0 1rem;
}
.surahhead::before { content: ""; position: absolute; inset: 8px; border: 1px solid var(--gold); border-radius: 14px; opacity: .4; pointer-events: none; }
.ayah { transition: background-color .2s; }
.ayah:hover { background: color-mix(in srgb, var(--surface-2) 55%, transparent); }
.ayah.ok { box-shadow: inset 3px 0 0 var(--green); }
[dir="rtl"] .ayah.ok { box-shadow: inset -3px 0 0 var(--green); }

/* ---------- recording box ---------- */
.recpanel { background: linear-gradient(180deg, var(--gold-soft), var(--surface) 60%); border-color: var(--gold); border-radius: 18px; padding: 1.3rem 1.5rem; }
.recpanel h3 { font-size: 1.35rem; }
.recsteps { display: flex; flex-wrap: wrap; gap: .5rem; list-style: none; margin: .3rem 0 .9rem; padding: 0; counter-reset: rs; }
.recsteps li { counter-increment: rs; display: inline-flex; align-items: center; gap: .45rem; font-size: .9rem; color: var(--ink); background: var(--surface); border: 1px solid var(--line); border-radius: 999px; padding: .2rem .8rem .2rem .3rem; }
[dir="rtl"] .recsteps li { padding: .2rem .3rem .2rem .8rem; }
.recsteps li::before { content: counter(rs); display: grid; place-items: center; width: 1.45rem; height: 1.45rem; border-radius: 50%; background: var(--primary); color: var(--primary-ink); font-size: .78rem; font-weight: 700; }
#recbtn { padding: .85rem 1.7rem; font-size: 1.05rem; box-shadow: 0 6px 16px -8px var(--primary); }

/* ---------- page change feel ---------- */
#progress { position: fixed; top: 0; inset-inline: 0; height: 3px; z-index: 100; background: var(--gold); transform-origin: left; transform: scaleX(0); opacity: 0; pointer-events: none; }
[dir="rtl"] #progress { transform-origin: right; }
#progress.run { opacity: 1; transform: scaleX(.8); transition: transform 1.2s cubic-bezier(.1, .7, .2, 1); }
#progress.done { opacity: 0; transform: scaleX(1); transition: transform .2s ease-out, opacity .35s ease .2s; }
#app.enter { animation: pagein .35s ease both; }
@keyframes pagein { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { #app.enter { animation: none; } #progress { transition: none !important; } }

/* ---------- redesign: hero, how-it-works, dashboard ---------- */
.orn { position: relative; }
.orn::before, .orn::after { content: ""; position: absolute; width: 38px; height: 38px; pointer-events: none; border: 2px solid var(--gold); opacity: .75; }
.orn::before { top: 10px; inset-inline-start: 10px; border-width: 2px 0 0 2px; border-start-start-radius: 14px; }
.orn::after { bottom: 10px; inset-inline-end: 10px; border-width: 0 2px 2px 0; border-end-end-radius: 14px; }
[dir="rtl"] .orn::before { border-width: 2px 2px 0 0; }
[dir="rtl"] .orn::after { border-width: 0 0 2px 2px; }

.hero2 {
  display: grid; grid-template-columns: 1.05fr .95fr; gap: 1.5rem; align-items: center; margin: 1rem 0 1.6rem;
  padding: 2.4rem 2.6rem; border-radius: 22px; color: var(--hero-ink); overflow: hidden;
  background:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72' fill='none' stroke='%23d9b45a' stroke-width='1' opacity='.16'%3E%3Crect x='20' y='20' width='32' height='32'/%3E%3Crect x='20' y='20' width='32' height='32' transform='rotate(45 36 36)'/%3E%3C/svg%3E"),
    linear-gradient(135deg, #0f4c3a 0%, #0a3529 100%);
  border: 1px solid rgba(217,180,90,.5);
}
.hero2.dash { grid-template-columns: 1fr auto; padding-block: 2rem; }
.hero2 h1 { font-size: clamp(2rem, 4.6vw, 3rem); color: #fff; margin: 0 0 .7rem; }
.hero2 p { margin: 0 0 1.3rem; color: var(--hero-muted); max-width: 40ch; font-size: 1.05rem; }
.hero2 .actions { display: flex; flex-wrap: wrap; gap: .6rem; }
.hero2 .trust { margin-top: 1.1rem; font-size: .88rem; color: var(--hero-muted); max-width: 44ch; }
.hero2-art { position: relative; display: grid; place-items: center; min-height: 360px; align-self: stretch; margin-block: -2.4rem -2.4rem; padding-top: 1.4rem; }
.heroart { width: min(100%, 300px); margin-inline-end: 2.5rem; height: auto; display: block; }
.floatcard {
  position: absolute; inset-inline-end: -.6rem; bottom: .4rem; width: 215px; padding: .9rem 1rem; border-radius: 16px; text-align: center;
  background: rgba(10,53,41,.92); border: 1px solid rgba(217,180,90,.55); box-shadow: 0 14px 30px rgba(0,0,0,.35);
}
.floatcard .quran { font-size: 1.35rem; line-height: 1.9; }
.floatcard .wave { max-width: 150px; margin-block: .4rem 0; }
.floatcard .tnote { font-size: .8rem; padding: .35rem .6rem; }
.floatcard .verified { margin-top: .5rem; }
.ring { position: relative; width: 150px; height: 150px; }
.ringtxt { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; line-height: 1.15; }
.ringtxt b { font-family: var(--font-title); font-size: 2rem; color: #fff; }
.ringtxt span { font-size: .78rem; color: var(--hero-muted); }

.howit { margin: 1.6rem 0; padding: 1.6rem 1.6rem 1.8rem; background: var(--surface); border: 1px solid var(--line); border-radius: 22px; }
.howit h2 { text-align: center; font-size: 1.7rem; margin-bottom: 1.1rem; }
.steps2 { list-style: none; margin: 0; padding: 0; display: flex; align-items: flex-start; justify-content: center; gap: .6rem; }
.steps2 li:not(.arrow) { flex: 1; max-width: 270px; text-align: center; }
.steps2 .arrow { align-self: center; font-size: 2.2rem; color: var(--gold); line-height: 1; padding-top: .5rem; }
[dir="rtl"] .steps2 .arrow { transform: scaleX(-1); }
.sicon { display: grid; place-items: center; width: 62px; height: 62px; margin: 0 auto .6rem; border-radius: 50%; background: var(--gold-soft); color: var(--primary); border: 1px solid var(--gold); }
.sicon svg { width: 28px; height: 28px; }
.steps2 h3 { font-size: 1.2rem; margin-bottom: .2rem; }
.steps2 p { margin: 0; color: var(--muted); font-size: .94rem; }

.sectionhead { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; }
.more { color: var(--primary); font-weight: 600; text-decoration: none; }
.more:hover { text-decoration: underline; }
.jstrip { display: grid; grid-template-columns: repeat(5, 1fr); gap: .8rem; }
.jtile {
  position: relative; display: flex; flex-direction: column; align-items: center; gap: .15rem; text-align: center;
  padding: 1.2rem .6rem .9rem; text-decoration: none; color: var(--ink); background: var(--surface);
  border: 1.5px solid var(--line); border-radius: 80px 80px 14px 14px;
}
.jtile:hover { border-color: var(--gold); }
.jtile b { font-family: var(--font-title); font-size: 1.15rem; line-height: 1.2; }
.jtile small { color: var(--muted); font-size: .8rem; }
.jicon { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--surface-2); color: var(--muted); margin-bottom: .3rem; }
.jicon svg { width: 20px; height: 20px; }
.jtile.done { border-color: var(--fresh-bd); } .jtile.done .jicon { background: var(--fresh-bg); color: var(--fresh-ink); }
.jtile.prog { border-color: var(--gold); background: var(--gold-soft); } .jtile.prog .jicon { background: var(--gold); color: #fff; }
.jbar { display: block; width: 80%; height: 5px; margin-top: .4rem; border-radius: 3px; background: rgba(0,0,0,.1); overflow: hidden; }
.jbar u { display: block; height: 100%; background: var(--gold); text-decoration: none; }
.feedcard { padding: 1.2rem 1.4rem; margin: 1.2rem 0; }
.feedcard h3 { margin: 0 0 .5rem; font-size: 1.3rem; }
.fnote { margin: .5rem 0 .6rem; padding: .6rem .9rem; background: var(--gold-soft); border-radius: 12px; font-size: 1.02rem; }

.grid .surah .num {
  display: grid; place-items: center; width: 2.5rem; height: 2.5rem; flex: none; font-weight: 700; color: var(--primary);
  background: var(--gold-soft); clip-path: polygon(50% 0, 62% 14%, 82% 14%, 86% 34%, 100% 50%, 86% 66%, 82% 86%, 62% 86%, 50% 100%, 38% 86%, 18% 86%, 14% 66%, 0 50%, 14% 34%, 18% 14%, 38% 14%);
}

@media (max-width: 760px) {
  .hero2, .hero2.dash { grid-template-columns: 1fr; padding: 1.7rem 1.3rem 1.5rem; text-align: start; }
  .hero2-art { min-height: 300px; }
  .floatcard { inset-inline-end: 0; width: 200px; }
  .ring { margin-inline: auto; }
  .steps2 { flex-direction: column; align-items: center; }
  .steps2 .arrow { transform: rotate(90deg); padding: 0; }
  [dir="rtl"] .steps2 .arrow { transform: rotate(90deg); }
  .jstrip { grid-template-columns: repeat(2, 1fr); }
  .jstrip .jtile:nth-child(n+5) { display: none; }
}
.heroart { margin-inline-end: 0; justify-self: start; }
.floatcard { width: 180px; bottom: 1.2rem; }
.floatcard .wave, .floatcard .tnote { display: none; }
.floatcard .quran { font-size: 1.15rem; }

/* ---------- round 3: fewer buttons, preview slot ---------- */
.loginlink { color: var(--ink); text-decoration: none; font-weight: 600; padding: .3rem .5rem; white-space: nowrap; }
.loginlink:hover { text-decoration: underline; }
.only-s { display: none !important; }
#side .side-bottom .sidebtn { text-align: center; text-decoration: none; display: block; }
.preview { margin: 1.6rem 0; text-align: center; }
.preview h2 { font-size: 1.7rem; margin-bottom: .9rem; }
.vframe { position: relative; max-width: 760px; margin: 0 auto; aspect-ratio: 16 / 9; border-radius: 20px; overflow: hidden; border: 1px solid rgba(217,180,90,.6); background: linear-gradient(135deg, #0f4c3a, #0a3529); }
.vframe iframe, .vframe video { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: #000; }
.vsoon { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: .6rem; color: var(--hero-ink); padding: 1rem;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72' fill='none' stroke='%23d9b45a' stroke-width='1' opacity='.16'%3E%3Crect x='20' y='20' width='32' height='32'/%3E%3Crect x='20' y='20' width='32' height='32' transform='rotate(45 36 36)'/%3E%3C/svg%3E"); }
.vsoon p { margin: 0; max-width: 32ch; color: var(--hero-muted); }
.vplay { display: grid; place-items: center; width: 68px; height: 68px; border-radius: 50%; background: var(--hero-gold); color: #2b2208; font-size: 1.5rem; padding-inline-start: .2rem; }
@media (max-width: 960px) {
  .only-s { display: block !important; }
  body:not(.hastab) #themebtn { display: none; }
}

/* ---------- goals ---------- */
.goalno { display: block; color: var(--gold-ink); font-weight: 600; font-size: .85rem; }
.journey .sectionhead h2, .goal h2 { margin: 0; font-size: 1.5rem; }
.goalbar { position: relative; height: 12px; margin: .5rem 0 1rem; border-radius: 8px; background: var(--surface-2); overflow: hidden; }
.goalbar i { position: absolute; inset-block: 0; inset-inline-start: 0; background: linear-gradient(90deg, var(--gold), var(--hero-gold)); border-radius: 8px; }
.goalbar span { position: absolute; inset-inline-end: .5rem; top: -2px; font-size: .62rem; font-weight: 700; color: var(--ink); line-height: 16px; }
.goal { margin: 1rem 0; padding: 1.2rem 1.3rem; }
.ghead { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; }
.gstat b { display: inline-flex; align-items: center; gap: .35rem; font-size: 1.1rem; }
.gstat svg { width: 18px; height: 18px; }
.gstat .ok { color: var(--green); } .gstat .lock { color: var(--muted); font-size: .92rem; font-weight: 600; }
.goal.locked { opacity: .72; border-style: dashed; }
.steps3 { display: flex; flex-direction: column; gap: .4rem; }
.step { position: relative; display: flex; align-items: center; gap: .8rem; padding: .65rem .9rem; border: 1px solid var(--line); border-radius: 12px; text-decoration: none; color: var(--ink); background: var(--surface); }
.step:hover { border-color: var(--gold); }
.step .sname { flex: 1; display: flex; flex-wrap: wrap; align-items: baseline; gap: .15rem .6rem; }
.step .sname small, .jtile small { color: var(--muted); }
.sdot { width: 24px; height: 24px; flex: none; border-radius: 50%; border: 2px solid var(--line); display: grid; place-items: center; color: #fff; }
.sdot svg { width: 14px; height: 14px; }
.step.done .sdot { background: var(--fresh-bd); border-color: var(--fresh-bd); }
.step.prog { border-color: var(--gold); background: var(--gold-soft); } .step.prog .sdot { border-color: var(--gold); }
.sprog { color: var(--muted); font-size: .85rem; }
.step .jbar { position: absolute; inset-inline: .9rem; bottom: 4px; width: auto; margin: 0; height: 3px; }
@media (max-width: 760px) { .jstrip .jtile:nth-child(n+5) { display: none; } }

/* status line: green = memorized, yellow = almost there, white = not started */
.sline { position: absolute; inset-inline: 14px; bottom: 5px; height: 4px; border-radius: 3px; background: #fff; border: 1px solid var(--line); box-sizing: content-box; }
:root[data-theme="dark"] .sline { background: var(--surface-2); }
.done > .sline { background: var(--fresh-bd); border-color: var(--fresh-bd); }
.prog > .sline { background: #e4b93c; border-color: #e4b93c; }
.step { padding-bottom: 1.05rem; }
.step.prog { background: var(--surface); border-color: var(--line); }
.step.prog .sdot { border-color: #e4b93c; }
.slabel { font-size: .82rem; color: var(--muted); }
.step.done .slabel { color: var(--green); }
.jtile.prog { background: var(--surface); border-color: var(--line); }
.jtile.prog .jicon { background: #e4b93c; }
.jtile { padding-bottom: 1.4rem; }
.jtile .sline { inset-inline: 22%; bottom: 10px; }

/* goals as folding cards */
details.goal > summary { list-style: none; cursor: pointer; }
details.goal > summary::-webkit-details-marker { display: none; }
details.goal > summary .goalbar { margin-bottom: .5rem; }
.goalopen { display: flex; align-items: center; gap: .3rem; color: var(--primary); font-weight: 600; font-size: .92rem; }
.goalopen b { display: inline-block; transition: transform .2s; font-size: 1.2rem; line-height: 1; }
details.goal[open] .goalopen b { transform: rotate(180deg); }
details.goal[open] > summary { margin-bottom: .8rem; }
details.goal > summary:focus-visible { outline: 2px solid var(--gold); outline-offset: 4px; border-radius: 8px; }

.ring.plain { border: 11px solid rgba(255,255,255,.14); border-radius: 50%; border-top-color: var(--hero-gold); }
.linkbtn { background: none; border: 0; padding: 0; color: var(--primary); text-decoration: underline; font: inherit; cursor: pointer; }

/* ---------- round 4: name, logo, tajweed, own goals, motion ---------- */
.logo .lstar { fill: none; stroke: var(--gold); }
.logo .tick { stroke: var(--primary); fill: none; }
#side .logo .lstar { fill: none; stroke: var(--hero-gold); }
#side .logo .tick { stroke: #fff; }
.brand { gap: .5rem; }
[dir="rtl"] .brand span, [dir="rtl"] .brand { font-family: "Scheherazade New", "Amiri", serif; font-size: 1.95rem; font-weight: 700; line-height: 1.5; }
[dir="rtl"] #side .brand { font-size: 1.95rem; }

/* tajweed colors */
.tj-h, .tj-s, .tj-l { color: #9a9a9a; }
.tj-n { color: #537fff; } .tj-p { color: #4050ff; } .tj-m { color: #000ebc; } .tj-o { color: #2144c1; }
.tj-q { color: #dd0008; } .tj-c { color: #d500b7; } .tj-f { color: #9400a8; }
.tj-w { color: #58b800; } .tj-i { color: #26bffd; } .tj-a { color: #169777; } .tj-u { color: #169200; }
.tj-d, .tj-b { color: #a1a1a1; } .tj-g { color: #ff7e1e; }
:root[data-theme="dark"] .tj-n { color: #8fb0ff; } :root[data-theme="dark"] .tj-p { color: #8a94ff; }
:root[data-theme="dark"] .tj-m { color: #7c88ff; } :root[data-theme="dark"] .tj-o { color: #7a9bff; }
:root[data-theme="dark"] .tj-q { color: #ff6b70; } :root[data-theme="dark"] .tj-f { color: #c968dc; }
:root[data-theme="dark"] .tj-w { color: #7fd62a; }
.actions2 { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; }
.chipbtn { border: 1px solid var(--line); background: var(--surface); color: var(--ink); border-radius: 999px; padding: .5rem 1rem; font: inherit; font-weight: 500; cursor: pointer; }
.chipbtn.on { border-color: var(--gold); background: var(--gold-soft); }
.chipbtn:disabled { opacity: .7; cursor: default; }
.tajguide { margin: .4rem 0 .2rem; }
.tajguide summary { cursor: pointer; color: var(--primary); font-weight: 600; }
.tajguide ul { list-style: none; margin: .5rem 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: .3rem 1rem; font-size: .92rem; }
.tajguide .tj { font-size: 1.1rem; }

/* own goals */
.mygoals { margin: 1.4rem 0; padding: 1.2rem 1.3rem; }
.mygoals h2 { margin: 0 0 .2rem; font-size: 1.4rem; }
.mgform { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; margin-top: 1rem; }
.mgform select { flex: 2 1 200px; } .mgform input { flex: 1 1 90px; max-width: 130px; }
.mgform small { flex-basis: 100%; }
.step .stepmain { flex: 1; display: flex; align-items: center; gap: .8rem; color: inherit; text-decoration: none; min-width: 0; }
.xbtn { border: 0; background: transparent; color: var(--muted); font-size: 1.4rem; line-height: 1; cursor: pointer; padding: .1rem .5rem; border-radius: 8px; }
.xbtn:hover { color: var(--red); background: var(--red-soft); }

/* motion: small, purposeful, and off for people who ask for less */
@media (prefers-reduced-motion: no-preference) {
  @keyframes rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
  @keyframes growx { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  @keyframes ringdraw { from { stroke-dashoffset: var(--c); } }
  @keyframes sway { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
  @keyframes floaty { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
  @keyframes glow { 0%, 100% { opacity: .75; } 50% { opacity: 1; } }
  @keyframes pop { 0% { transform: scale(.6); opacity: 0; } 70% { transform: scale(1.08); } 100% { transform: none; opacity: 1; } }

  #app.enter .hero2-text > * { animation: rise .6s cubic-bezier(.2,.7,.2,1) both; }
  #app.enter .hero2-text > :nth-child(2) { animation-delay: .08s; } #app.enter .hero2-text > :nth-child(3) { animation-delay: .16s; } #app.enter .hero2-text > :nth-child(4) { animation-delay: .24s; }
  #app.enter .hero2-art, #app.enter .hero2 .ring { animation: rise .7s .15s cubic-bezier(.2,.7,.2,1) both; }
  #app.enter .steps2 > li, #app.enter .jtile, #app.enter .feat, #app.enter .surah, #app.enter .tile, #app.enter .step, #app.enter .goal { animation: rise .5s cubic-bezier(.2,.7,.2,1) both; }
  #app.enter .steps2 > li:nth-child(2), #app.enter .jtile:nth-child(2), #app.enter .step:nth-child(2) { animation-delay: .05s; }
  #app.enter .steps2 > li:nth-child(3), #app.enter .jtile:nth-child(3), #app.enter .step:nth-child(3) { animation-delay: .1s; }
  #app.enter .steps2 > li:nth-child(4), #app.enter .jtile:nth-child(4), #app.enter .step:nth-child(4) { animation-delay: .15s; }
  #app.enter .steps2 > li:nth-child(5), #app.enter .jtile:nth-child(5), #app.enter .step:nth-child(5) { animation-delay: .2s; }
  #app.enter .goalbar i, #app.enter .sline { transform-origin: left center; animation: growx .9s .2s cubic-bezier(.2,.7,.2,1) both; }
  [dir="rtl"] #app.enter .goalbar i, [dir="rtl"] #app.enter .sline { transform-origin: right center; }
  #app.enter .ring circle:nth-child(2) { animation: ringdraw 1.3s .25s cubic-bezier(.2,.7,.2,1) both; }
  #app.enter .sdot svg { animation: pop .4s .5s both; }

  .heroart .lantern { transform-origin: 180px 62px; transform-box: view-box; animation: sway 5s ease-in-out infinite; }
  .heroart polygon[fill^="url(#beam"] { animation: glow 6s ease-in-out infinite; }
  .floatcard { animation: floaty 6s ease-in-out infinite; }

  .btn, button.primary, .chipbtn, .jtile, .step, .surah, .feat, .tile, .card { transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease, background-color .18s ease; }
  .btn:hover, button.primary:hover, .chipbtn:hover { transform: translateY(-2px); }
  .btn:active, button.primary:active, .chipbtn:active { transform: translateY(0) scale(.98); }
  .jtile:hover, .surah:hover, .feat:hover, .tile:hover { transform: translateY(-3px); box-shadow: 0 10px 22px rgba(60,40,10,.12); }
  .step:hover { transform: translateX(3px); } [dir="rtl"] .step:hover { transform: translateX(-3px); }
  .goalopen b { transition: transform .25s; }
  details.goal[open] .steps3 { animation: rise .3s both; }
  #side nav a { transition: background-color .2s, color .2s, padding-inline-start .2s; }
  #side nav a:hover { padding-inline-start: 1.1rem; }
}
.actions2 { justify-content: center; }
.tajguide { text-align: start; }
.tajguide summary { text-align: center; }

/* phones: visitors see Log in and Sign up in the top bar (the search lives on the Surahs page) */
@media (max-width: 960px) {
  .hide-s { display: inline-block; }
  body:not(.hastab) .gsearch { display: none; }
  body:not(.hastab) .hdrtools { margin-inline-start: auto; }
  .loginlink { padding: .3rem .35rem; font-size: .95rem; }
}
@media (max-width: 560px) {
  header#top { gap: .4rem; flex-wrap: nowrap; padding-inline: .7rem; }
  .hdrtools { gap: .25rem; flex-wrap: nowrap; }
  .hdrtools .btn.small { padding: .4rem .8rem; font-size: .88rem; white-space: nowrap; }
  .loginlink { font-size: .88rem; padding: .3rem .25rem; }
  #langbtn { padding: .35rem .6rem; font-size: .82rem; }
}

/* ---------- round 5: more motion ---------- */
/* ayah being played */
.ayah.playing { box-shadow: inset 4px 0 0 var(--gold); }
[dir="rtl"] .ayah.playing { box-shadow: inset -4px 0 0 var(--gold); }
.ayah.playing .tools .n { background: var(--gold); color: #fff; border-color: var(--gold); }

/* goal path under the five step cards */
.jpath { position: relative; display: grid; grid-template-columns: repeat(5, 1fr); align-items: center; margin: .5rem 0 .2rem; height: 22px; }
.jpath::before, .jpath::after { content: ""; position: absolute; top: 50%; inset-inline-start: 10%; height: 4px; margin-top: -2px; border-radius: 3px; }
.jpath::before { width: 80%; background: var(--line); }
.jpath::after { width: var(--fill); background: var(--gold); }
.pnode { position: relative; z-index: 1; justify-self: center; width: 16px; height: 16px; border-radius: 50%; background: var(--surface); border: 3px solid var(--line); }
.pnode.done { background: var(--fresh-bd); border-color: var(--fresh-bd); }
.pnode.prog { background: var(--gold); border-color: var(--gold); }
@media (max-width: 760px) { .jpath { display: none; } }

/* skeleton */
.skel { padding-top: 1rem; }
.sk { display: block; border-radius: 12px; background: var(--surface-2); }
.sk-h { height: 2rem; width: 45%; margin-bottom: 1rem; } .sk-l { height: 1rem; margin-bottom: .7rem; } .sk-l.short { width: 60%; }
.skgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1rem; margin-top: 1.4rem; }
.sk-c { height: 130px; border-radius: 18px; }

/* recording bars */
.levels { display: none; align-items: center; justify-content: center; gap: 3px; height: 54px; margin-top: .8rem; }
.levels.on { display: flex; }
.levels i { width: 5px; height: 100%; border-radius: 3px; background: var(--gold); transform: scaleY(.12); transition: transform .08s linear; }

/* celebration */
.celeb { position: fixed; inset: 0; z-index: 200; display: grid; place-items: center; background: rgba(8,30,24,.55); cursor: pointer; }
.celeb.out { opacity: 0; transition: opacity .3s; }
.celeb-card { position: relative; text-align: center; max-width: 340px; padding: 2rem 1.8rem 1.6rem; border-radius: 22px; background: var(--surface); border: 2px solid var(--gold); cursor: default; }
.celeb-badge { display: grid; place-items: center; width: 74px; height: 74px; margin: -3.4rem auto .8rem; border-radius: 50%; background: var(--fresh-bd); color: #fff; border: 5px solid var(--surface); }
.celeb-badge svg { width: 36px; height: 36px; }
.celeb-card h2 { font-size: 1.9rem; margin: 0 0 .3rem; } .celeb-card p { margin: 0 0 1.2rem; color: var(--muted); }
.stars { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.stars i { position: absolute; top: -8%; font-style: normal; color: var(--hero-gold); font-size: 1.4rem; opacity: 0; }

/* teacher: a reviewed card slides away */
.card.rec.leaving { overflow: hidden; border-color: var(--fresh-bd); }
.card.rec.leaving[data-out="retry"] { border-color: var(--aging-bd); }

@media (prefers-reduced-motion: no-preference) {
  @keyframes shimmer { from { opacity: .55; } to { opacity: 1; } }
  .sk { animation: shimmer .9s ease-in-out infinite alternate; }
  @keyframes pulsen { 0%, 100% { box-shadow: 0 0 0 0 rgba(180,138,44,.5); } 50% { box-shadow: 0 0 0 7px rgba(180,138,44,0); } }
  .ayah.playing .tools .n { animation: pulsen 1.3s infinite; }
  .ayah.playing { animation: glow 2s ease-in-out infinite; }
  .jpath::after { transform-origin: left center; animation: growx 1s .4s cubic-bezier(.2,.7,.2,1) both; }
  [dir="rtl"] .jpath::after { transform-origin: right center; }
  .pnode { animation: pop .4s calc(.2s + var(--i) * .12s) both; }
  .pnode.prog { animation: pop .4s calc(.2s + var(--i) * .12s) both, pulsen 1.6s 1s infinite; }
  .celeb { animation: fadein .25s both; }
  .celeb-card { animation: pop .5s .1s both; }
  .stars i { animation-name: fall; animation-timing-function: linear; animation-iteration-count: 2; }
  @keyframes fall { 0% { transform: translateY(0) rotate(0); opacity: 0; } 10% { opacity: 1; } 100% { transform: translateY(115vh) rotate(260deg); opacity: .9; } }
  @keyframes fadein { from { opacity: 0; } }
  .card.rec { transition: transform .4s ease, opacity .4s ease, max-height .4s ease, margin .4s ease, padding .4s ease; max-height: 1400px; }
  .card.rec.leaving { transform: translateX(60px); opacity: 0; max-height: 0; margin-block: 0; padding-block: 0; }
  [dir="rtl"] .card.rec.leaving { transform: translateX(-60px); }

  /* cross-page fade; the menu and top bar stay in place */
  @view-transition { navigation: auto; }
  #side { view-transition-name: side; }
  header#top { view-transition-name: topbar; }
  #tabbar { view-transition-name: tabbar; }
  ::view-transition-old(root), ::view-transition-new(root) { animation-duration: .22s; }
}
@media (prefers-reduced-motion: reduce) { .celeb-card, .stars i { animation: none; } .stars { display: none; } }

/* welcome card + teacher guide */
.welcome { margin-bottom: 1.2rem; background: var(--gold-soft); border-color: var(--gold); }
.welcome h3 { margin-top: 0; }
.guidecard { margin-bottom: .9rem; }
.guidecard h3 { display: flex; align-items: center; gap: .6rem; margin: 0 0 .4rem; }
.guidecard p { margin: 0; color: var(--muted); }
.gnum { display: inline-grid; place-items: center; width: 1.9rem; height: 1.9rem; border-radius: 50%; background: var(--primary); color: #fff; font-size: .95rem; flex: none; }

/* subscription page */
.paystatus { font-weight: 600; margin-bottom: 1rem; }
.paystatus.on { background: var(--fresh-bg); border-color: var(--fresh-bd); color: var(--fresh-ink); }
.paystatus.off { background: var(--gold-soft); border-color: var(--gold); }
.plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; margin-bottom: 1rem; }
.plan { cursor: pointer; position: relative; }
.plan input { width: auto; margin: 0; position: absolute; inset-block-start: 1rem; inset-inline-end: 1rem; accent-color: var(--primary); }
.plan:has(input:checked) { border-color: var(--primary); box-shadow: 0 0 0 2px var(--primary); }
.plan h3 { margin: 0 0 .3rem; } .plan p { margin: .6rem 0 0; }
.price { font-size: 1.35rem; font-weight: 700; color: var(--primary); }
.paymethods { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; margin-bottom: 1rem; }
.pm h3 { margin: 0 0 .5rem; }
.pline { display: flex; justify-content: space-between; gap: 1rem; padding: .25rem 0; border-bottom: 1px solid var(--line); }
.pline span { color: var(--muted); }
.payreq { display: flex; align-items: center; gap: .6rem; flex-wrap: wrap; margin-bottom: .6rem; }
.badge.confirmed { background: var(--green-soft); color: var(--green); } .badge.rejected { background: var(--red-soft); color: var(--red); }

/* pricing on the home page */
.pricing { margin: 2.5rem 0; text-align: center; }
.pricing .plans { max-width: 760px; margin-inline: auto; text-align: start; }
.pcard { position: relative; padding-top: 1.6rem; }
.pcard.gold { border: 2px solid var(--gold); }
.ptag { position: absolute; inset-block-start: -.8rem; inset-inline-start: 1.2rem; background: var(--gold); color: #fff; padding: .15rem .8rem; border-radius: 999px; font-size: .8rem; font-weight: 600; }
.pfeat { list-style: none; padding: 0; margin: 1rem 0 1.2rem; display: grid; gap: .55rem; }
.pfeat li { display: flex; gap: .5rem; align-items: flex-start; }
.pfeat svg { flex: none; width: 20px; height: 20px; color: var(--fresh-bd); margin-top: .15rem; }
.pcard .btn { display: block; text-align: center; }

.pricing .sectionhead { display: block; margin-bottom: 1.5rem; }
.pricing .sectionhead p { margin: .4rem 0 0; }
.pcard .pfeat { margin: 1rem 0 0; }
.pcard .btn { margin-top: 1.4rem; }

.pm h3 { display: flex; align-items: center; gap: .6rem; }
.paybadge { display: inline-grid; place-items: center; width: 38px; height: 38px; border-radius: 10px; flex: none; }
.paybadge svg { width: 22px; height: 22px; }
.pline b { overflow-wrap: anywhere; text-align: end; }
.welcome { padding: 1.3rem 1.5rem; } .welcome h3 { margin-bottom: .7rem; } .welcome .recsteps { margin-bottom: 1rem; }

.basmala.playing { background: var(--playing); border-radius: 14px; padding: .3rem 1rem; }

/* ---------- sidebar menu v2: sliding highlight, icon chips, quick settings ---------- */
#side nav { position: relative; flex: none; gap: .15rem; }
#side nav a { position: relative; z-index: 1; border-color: transparent !important; background: transparent !important; padding: .5rem .7rem; }
#side nav a.active { color: #fff; }
.navpill { position: absolute; z-index: 0; inset-inline: 0; top: 0; height: 0; opacity: 0; border-radius: 14px; background: rgba(217,180,90,.17); border: 1px solid rgba(217,180,90,.35); transition: transform .38s cubic-bezier(.3,.8,.25,1), height .3s, opacity .2s; pointer-events: none; }
.navpill::before { content: ""; position: absolute; inset-block: 22%; inset-inline-start: -1px; width: 4px; border-radius: 4px; background: var(--hero-gold); }
.ico { display: inline-grid; place-items: center; width: 34px; height: 34px; border-radius: 11px; background: rgba(255,255,255,.07); flex: none; transition: background .25s, color .25s, transform .25s; }
.ico svg { width: 19px !important; height: 19px !important; }
#side nav a:hover .ico { background: rgba(255,255,255,.14); }
#side nav a.active .ico { background: var(--hero-gold); color: #1d2a24; }
#side nav a.active .ico svg { color: inherit !important; }
#side nav a span { transition: transform .2s; }

.side-tools { display: flex; flex-direction: column; gap: .15rem; padding-top: .8rem; border-top: 1px solid var(--side-line); }
.toolrow { display: flex; align-items: center; gap: .75rem; width: 100%; padding: .4rem .7rem; border-radius: 14px; border: 0; background: transparent; color: var(--side-muted); font: inherit; font-weight: 500; text-align: start; cursor: pointer; }
.toolrow:hover { color: #fff; background: rgba(255,255,255,.06); }
.toolrow span { flex: 1; }
.sw { position: relative; flex: none; width: 40px; height: 22px; border-radius: 99px; background: rgba(255,255,255,.2); transition: background .25s; }
.sw u { position: absolute; top: 3px; inset-inline-start: 3px; width: 16px; height: 16px; border-radius: 50%; background: #fff; transition: transform .25s cubic-bezier(.3,.9,.3,1.2); }
.toolrow.on .sw { background: var(--hero-gold); }
.toolrow.on .sw u { transform: translateX(18px); }
[dir="rtl"] .toolrow.on .sw u { transform: translateX(-18px); }
.seglabel { margin: .7rem .7rem .3rem; font-size: .8rem; color: var(--side-muted); }
.seg { position: relative; display: grid; grid-template-columns: 1fr 1fr; margin: 0 .4rem; padding: 3px; border-radius: 99px; background: rgba(255,255,255,.08); border: 1px solid var(--side-line); }
.seg .thumb { position: absolute; top: 3px; bottom: 3px; inset-inline-start: 3px; width: calc(50% - 3px); border-radius: 99px; background: var(--hero-gold); transition: transform .3s cubic-bezier(.3,.9,.3,1.1); }
.seg.warsh .thumb { transform: translateX(100%); }
[dir="rtl"] .seg.warsh .thumb { transform: translateX(-100%); }
.seg button { position: relative; z-index: 1; padding: .4rem 0; border: 0; background: transparent; color: var(--side-muted); font: inherit; font-weight: 600; cursor: pointer; transition: color .25s; }
.seg.hafs button[data-rw="hafs"], .seg.warsh button[data-rw="warsh"] { color: #1d2a24; }
.side-bottom { padding-top: .8rem; }

@media (prefers-reduced-motion: no-preference) {
  @keyframes slidein { from { opacity: 0; transform: translateX(-14px); } to { opacity: 1; transform: none; } }
  [dir="rtl"] #side nav a, [dir="rtl"] .toolrow { --sx: 14px; }
  #side nav a { animation: slidein .45s calc(var(--i) * 70ms + .05s) both; }
  .side-tools { animation: slidein .5s .45s both; }
  @keyframes wiggle { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-12deg) scale(1.08); } 60% { transform: rotate(9deg) scale(1.08); } }
  #side nav a:hover .ico, .toolrow:hover .ico { animation: wiggle .5s; }
  @keyframes pillglow { 0%, 100% { box-shadow: 0 0 0 0 rgba(217,180,90,0); } 50% { box-shadow: 0 0 18px 0 rgba(217,180,90,.28); } }
  .navpill { animation: pillglow 3s ease-in-out infinite; }
}
[dir="rtl"] #side nav a { animation-name: slidein-rtl; }
@media (prefers-reduced-motion: no-preference) { @keyframes slidein-rtl { from { opacity: 0; transform: translateX(14px); } to { opacity: 1; transform: none; } } }

/* ---------- colorful icon chips + the top-right menu ---------- */
.ico[class*="ic-"] { color: #fff; background-image: var(--g) !important; box-shadow: 0 2px 6px rgba(0,0,0,.25), inset 0 1px 0 rgba(255,255,255,.35); }
.ico[class*="ic-"] svg { color: #fff !important; filter: drop-shadow(0 1px 1px rgba(0,0,0,.25)); }
.ic-home { --g: linear-gradient(135deg, #ffd166, #f08a24); }
.ic-list { --g: linear-gradient(135deg, #6cb2ff, #3a64e0); }
.ic-book { --g: linear-gradient(135deg, #3ee0a6, #0f9d6c); }
.ic-money { --g: linear-gradient(135deg, #7df29a, #14a04d); }
.ic-help { --g: linear-gradient(135deg, #cf9bff, #8452ee); }
.ic-flag { --g: linear-gradient(135deg, #ff8fa3, #e0204f); }
.ic-grid { --g: linear-gradient(135deg, #5ce6f5, #0b8aa8); }
.ic-wave { --g: linear-gradient(135deg, #ffb066, #e8590c); }
.ic-check { --g: linear-gradient(135deg, #78b8ff, #2563eb); }
.ic-headset { --g: linear-gradient(135deg, #b5a1ff, #6d3fe0); }
.ic-moon { --g: linear-gradient(135deg, #9aa7ff, #4a45e0); }
.ic-share { --g: linear-gradient(135deg, #62d0ff, #0279c4); }
.ic-shield { --g: linear-gradient(135deg, #52e3cf, #0b8f85); }
.ic-mail { --g: linear-gradient(135deg, #ffd45e, #d9780a); }
#side nav a.active .ico[class*="ic-"] { transform: scale(1.08); box-shadow: 0 0 0 2px rgba(255,255,255,.55), 0 4px 12px rgba(0,0,0,.35); }
#side nav a:hover .ico[class*="ic-"] { filter: brightness(1.12); }

.ddwrap { position: relative; }
.menutop { display: inline-flex; align-items: center; gap: .45rem; padding: .35rem .95rem .35rem .75rem; border-radius: 999px; border: 1.5px solid var(--gold); background: var(--surface); color: var(--ink); font: inherit; font-weight: 600; cursor: pointer; transition: background .2s, transform .2s; }
.menutop svg { width: 20px; height: 20px; fill: var(--gold-ink, var(--gold)); stroke: none; transition: transform .35s cubic-bezier(.3,.9,.3,1.2); }
.menutop:hover, .ddwrap.open .menutop { background: var(--gold-soft); }
.ddwrap.open .menutop svg { transform: rotate(90deg) scale(1.1); }
.dd { position: absolute; z-index: 80; top: calc(100% + 10px); inset-inline-end: 0; width: min(330px, 92vw); padding: .5rem; background: var(--surface); border: 1px solid var(--line); border-radius: 20px; box-shadow: 0 20px 55px rgba(0,0,0,.25); opacity: 0; visibility: hidden; transform: translateY(-8px) scale(.96); transform-origin: top; transition: opacity .2s, transform .28s cubic-bezier(.3,.9,.3,1.1), visibility 0s .28s; }
.ddwrap.open .dd { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.ddi { display: flex; align-items: center; gap: .75rem; width: 100%; padding: .45rem .55rem; border-radius: 14px; border: 0; background: transparent; color: var(--ink); font: inherit; font-weight: 500; text-decoration: none; text-align: start; cursor: pointer; }
a.ddi:hover, button.ddi:hover { background: var(--surface-2); }
.ddi span { flex: 1; }
.ddsep { height: 1px; background: var(--line); margin: .35rem .4rem; }
.dd .ico { width: 36px; height: 36px; }
.dd .seg { margin: 0; width: 148px; background: var(--surface-2); border-color: var(--line); }
.dd .seg button { color: var(--muted); }
.dd .seg.hafs button[data-rw="hafs"], .dd .seg.warsh button[data-rw="warsh"] { color: #1d2a24; }
.dd .sw { background: var(--line); }
.ddi.on .sw { background: var(--gold); }
.ddi.on .sw u { transform: translateX(18px); }
[dir="rtl"] .ddi.on .sw u { transform: translateX(-18px); }
@media (max-width: 560px) { .mt-label { display: none; } .menutop { padding: .35rem .6rem; } }
@media (prefers-reduced-motion: no-preference) {
  @keyframes ddin { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
  .ddwrap.open .ddi { animation: ddin .35s calc(var(--i) * 50ms + .05s) both; }
}

.ic-star { --g: linear-gradient(135deg, #ffe08a, #e0a000); }
/* how it works page */
.howpage { max-width: 820px; margin-inline: auto; }
.howhead { text-align: center; margin: .5rem 0 2rem; }
.howhead h1 { font-size: 2.3rem; margin: 0 0 .4rem; }
.timeline { list-style: none; margin: 0; padding: 0; position: relative; }
.timeline::before { content: ""; position: absolute; inset-block: 1.2rem; inset-inline-start: 1.35rem; width: 3px; border-radius: 3px; background: linear-gradient(var(--gold), var(--line)); }
.tstep { position: relative; display: flex; gap: 1rem; margin-bottom: 1.1rem; }
.tnum { flex: none; z-index: 1; display: grid; place-items: center; width: 2.8rem; height: 2.8rem; border-radius: 50%; background: var(--primary); color: #fff; font-weight: 700; font-size: 1.15rem; border: 4px solid var(--bg); box-shadow: 0 0 0 2px var(--gold); }
.tnum.gold { background: var(--gold); color: #3a2a00; }
.tcard { flex: 1; display: flex; gap: 1rem; align-items: flex-start; padding: 1.1rem 1.2rem; }
.tcard .ico { width: 48px; height: 48px; border-radius: 14px; }
.tcard .ico svg { width: 26px !important; height: 26px !important; }
.tcard h2 { margin: 0 0 .3rem; font-size: 1.2rem; } .tcard p { margin: 0; color: var(--muted); }
.goldcard { border: 2px solid var(--gold); background: var(--gold-soft); }
.ptag.static { position: static; display: inline-block; margin-bottom: .4rem; }
.legend3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: .7rem; margin-top: .9rem; }
.lg { display: flex; gap: .6rem; align-items: flex-start; padding: .6rem .7rem; border-radius: 14px; background: var(--surface-2); }
.lg b { flex: none; width: 1.4rem; height: 1.4rem; border-radius: 50%; margin-top: .15rem; border: 2px solid var(--line); }
.lg.green b { background: var(--fresh-bd); border-color: var(--fresh-bd); } .lg.yellow b { background: #e4b93c; border-color: #e4b93c; } .lg.white b { background: #fff; }
.lg span { display: flex; flex-direction: column; font-size: .92rem; color: var(--muted); } .lg strong { color: var(--ink); }
.goodtitle { text-align: center; margin: 2.2rem 0 1rem; }
.goodgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 1rem; }
.goodcard .ico { margin-bottom: .6rem; } .goodcard h2 { margin: 0 0 .3rem; font-size: 1.05rem; } .goodcard p { margin: 0; color: var(--muted); font-size: .95rem; }
.howcta { margin: 2rem 0 1rem; } .howcta .btn { padding: .8rem 2.2rem; font-size: 1.1rem; }
@media (max-width: 560px) { .tcard { flex-direction: column; gap: .6rem; } .tnum { width: 2.4rem; height: 2.4rem; } .timeline::before { inset-inline-start: 1.15rem; } .howhead h1 { font-size: 1.8rem; } }
@media (prefers-reduced-motion: no-preference) {
  .tstep { opacity: 0; transform: translateY(26px); transition: opacity .6s ease, transform .6s cubic-bezier(.2,.8,.2,1); }
  .tstep.in { opacity: 1; transform: none; }
  .tstep.in .tnum { animation: pop .5s .1s both; }
  .timeline::before { transform-origin: top; animation: growy 1.4s .2s both; }
  @keyframes growy { from { transform: scaleY(0); } to { transform: scaleY(1); } }
  .goodcard { transition: transform .25s, box-shadow .25s; } .goodcard:hover { transform: translateY(-4px); }
}
.goodgrid { grid-template-columns: repeat(2, 1fr); } @media (max-width: 560px) { .goodgrid { grid-template-columns: 1fr; } }

/* ---- Surahs page: view switch, revelation colors, surah header ---- */
.viewseg { position: relative; display: inline-grid; grid-template-columns: repeat(3, 1fr); background: var(--surface-2, var(--green-soft)); border: 1px solid var(--line, #d9d4c4); border-radius: 999px; padding: 4px; margin-top: .8rem; }
.viewseg button { position: relative; z-index: 1; background: none; border: 0; padding: .45rem 1.3rem; border-radius: 999px; font-weight: 600; color: var(--muted); cursor: pointer; }
.viewseg .thumb { position: absolute; top: 4px; bottom: 4px; width: calc((100% - 8px) / 3); background: var(--primary); border-radius: 999px; transition: inset-inline-start .28s cubic-bezier(.4,.1,.2,1); inset-inline-start: 4px; }
.viewseg.v-juz .thumb { inset-inline-start: calc(4px + (100% - 8px) / 3); }
.viewseg.v-hizb .thumb { inset-inline-start: calc(4px + 2 * (100% - 8px) / 3); }
.viewseg.v-surah button[data-v="surah"], .viewseg.v-juz button[data-v="juz"], .viewseg.v-hizb button[data-v="hizb"] { color: var(--primary-ink); }
.mklegend { display: flex; align-items: center; gap: .5rem; font-size: .85rem; color: var(--muted); margin-top: .7rem; }
.mk-dot { width: .7rem; height: .7rem; border-radius: 50%; display: inline-block; margin-inline-start: .6rem; }
.mk-dot:first-child { margin-inline-start: 0; }
.mk-dot.mk { background: var(--gold); } .mk-dot.md { background: var(--green); }
.grid .surah { border-inline-start: 4px solid transparent; animation: cardin .35s ease both; animation-delay: calc(var(--i, 0) * 25ms); }
.grid .surah.mk { border-inline-start-color: var(--gold); }
.grid .surah.md { border-inline-start-color: var(--green); }
.grid .surah.jh { border-inline-start-color: var(--gold); }
.grid .surah .ar { font-size: 1.65rem; }
.grid .surah .en { font-size: .88rem; }
@keyframes cardin { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.shpills { display: flex; flex-wrap: wrap; justify-content: center; gap: .45rem; margin-top: .6rem; position: relative; }
.shpills .pill { padding: .2rem .8rem; border-radius: 999px; border: 1px solid var(--line, #d9d4c4); font-size: .85rem; background: var(--surface, #fff); }
.shpills .pill.mk { border-color: var(--gold); color: var(--gold); }
.shpills .pill.md { border-color: var(--green); color: var(--green); }
.surahnav { display: flex; justify-content: space-between; gap: .8rem; margin-top: 1.2rem; }
.snav { display: flex; align-items: center; gap: .7rem; padding: .7rem 1rem; border: 1px solid var(--line, #d9d4c4); border-radius: 14px; background: var(--surface, #fff); text-decoration: none; color: inherit; max-width: 48%; }
.snav:hover { border-color: var(--gold); }
.snav small { display: block; color: var(--muted); font-size: .78rem; }
.snav .arr { font-size: 1.8rem; color: var(--gold); line-height: 1; }
[dir="rtl"] .snav .arr { transform: scaleX(-1); }
.ayah.flash { animation: ayflash 2s ease; }
@keyframes ayflash { 0%,60% { background: var(--gold-soft, #f6ecc8); } 100% { background: transparent; } }
@media (prefers-reduced-motion: reduce) { .grid .surah, .ayah.flash { animation: none; } }
.gsearch-gap{flex:1}

/* ---- Surahs tabs + "next for you" card ---- */
.tabsline { display: flex; gap: 1.4rem; border-bottom: 1px solid var(--line, #d9d4c4); margin-top: 1rem; overflow-x: auto; }
.tabsline:empty { display: none; }
.tabb { background: none; border: 0; border-bottom: 3px solid transparent; border-radius: 0; padding: .55rem .1rem; font-weight: 600; color: var(--muted); cursor: pointer; white-space: nowrap; margin-bottom: -1px; }
.tabb.active { color: var(--text, inherit); border-bottom-color: var(--gold); }
.contcard { display: flex; align-items: center; gap: .9rem; padding: .8rem 1rem; margin: .6rem 0 1rem; border: 1px solid var(--gold); border-radius: 16px; background: var(--surface, #fff); text-decoration: none; color: inherit; }
.contcard:hover { background: var(--green-soft); }
.contcard span { flex: 1; } .contcard small { display: block; color: var(--muted); font-size: .8rem; } .contcard b { font-size: 1.05rem; }
.contcard .arr { flex: 0; font-size: 1.8rem; color: var(--gold); line-height: 1; }
[dir="rtl"] .contcard .arr { transform: scaleX(-1); }
.grouph { grid-column: 1 / -1; margin: .8rem 0 0; font-size: 1rem; color: var(--muted); }
.tabb,.tabb:hover,.tabb.active{background:none;box-shadow:none}
.drillhead { grid-column: 1 / -1; display: flex; align-items: center; gap: .9rem; margin-top: .2rem; }
.drillhead h3 { margin: 0; font-size: 1.3rem; }

/* ---- Plans page ---- */
.plansintro { padding: .6rem 0 .2rem; } .plansintro h1 { margin-bottom: .3rem; }
.plantoggles { display: flex; flex-wrap: wrap; justify-content: center; gap: .8rem; margin: 1rem 0; }
.pseg { display: inline-flex; background: var(--green-soft); border: 1px solid var(--line, #d9d4c4); border-radius: 999px; padding: 4px; }
.pseg button { background: none; border: 0; box-shadow: none; padding: .4rem 1.1rem; border-radius: 999px; font-weight: 600; color: var(--muted); cursor: pointer; }
.pseg button.on { background: var(--primary); color: var(--primary-ink); }
.pseg button em { font-style: normal; font-size: .75rem; color: var(--gold); margin-inline-start: .3rem; }
.pseg button.on em { color: #f2d98a; }
.cmp { margin-top: 1.6rem; }
.cmptable { width: 100%; border-collapse: collapse; background: var(--surface, #fff); border: 1px solid var(--line, #d9d4c4); border-radius: 14px; overflow: hidden; }
.cmptable th, .cmptable td { padding: .7rem .9rem; text-align: center; border-bottom: 1px solid var(--line, #e6e1d2); }
.cmptable th:first-child, .cmptable td:first-child { text-align: start; }
.cmptable tr:last-child td { border-bottom: 0; }
.cmptable td svg { width: 22px; height: 22px; color: var(--green); }
.cmptable .dash { color: var(--muted); }
.paybadges { display: flex; flex-wrap: wrap; gap: .6rem; margin: .6rem 0; }
.paychip { display: inline-flex; align-items: center; gap: .5rem; padding: .35rem .9rem .35rem .4rem; border: 1px solid var(--line, #d9d4c4); border-radius: 999px; background: var(--surface, #fff); font-weight: 600; font-size: .9rem; }
.planstrip { text-align: center; margin: .8rem 0; border-color: var(--gold); }
.payterm select { max-width: 22rem; }
.payamt { margin: .6rem 0 0; }
.cmp + section { margin-top: 2rem; }
.pcard.silver { border: 2px solid #a9b0ba; background: linear-gradient(180deg, #f3f5f8, var(--surface, #fff) 40%); }
[data-theme="dark"] .pcard.silver { border-color: #8a929d; background: var(--surface, #1b2420); }
.paynote { display: flex; align-items: center; gap: .8rem; margin-top: .8rem; padding: 1rem 1.2rem; border: 1px solid var(--green); border-radius: 14px; background: var(--green-soft); font-size: 1.05rem; color: var(--green); }
.paynote svg { width: 28px; height: 28px; flex: none; }
.paynote b { font-weight: 700; }
.monthnote { display: flex; align-items: center; justify-content: center; gap: .5rem; margin: 1rem auto; padding: .45rem 1.1rem; width: fit-content; max-width: 100%; border-radius: 999px; background: var(--green-soft); color: var(--green); font-weight: 600; }
.monthnote svg { width: 20px; height: 20px; flex: none; }
.plantoggles:empty { display: none; }

/* ---- Gold calls ---- */
.callscard { margin: 1rem 0; border-color: var(--gold); }
.callshead { display: flex; align-items: center; gap: .7rem; } .callshead h3 { margin: 0; flex: 1; }
.callsleft { color: var(--green); } .callsleft.none { color: var(--muted); }
.cdots { display: flex; flex-wrap: wrap; gap: .5rem; margin: .8rem 0; }
.cdot { width: 1.6rem; height: 1.6rem; border-radius: 50%; background: #c9ccd1; display: inline-block; }
.cdot.on { background: var(--gold); box-shadow: inset 0 0 0 3px rgba(255,255,255,.35); }
.callsn { display: inline-flex; align-items: center; gap: .4rem; flex-wrap: wrap; }

/* ---- Contact page + help button ---- */
.contactbtns { display: flex; flex-wrap: wrap; justify-content: center; gap: .7rem; margin: 1rem 0; }
.contactform { max-width: 36rem; margin: 1rem auto; }
.contactform textarea { width: 100%; }
.hp { position: absolute; inset-inline-start: -9999px; width: 1px; height: 1px; opacity: 0; }
.helper { position: fixed; inset-inline-end: 1.1rem; bottom: 1.1rem; z-index: 40; }
body.hastab .helper { bottom: 5.4rem; }
@media (min-width: 900px) { body.hastab .helper { bottom: 1.1rem; } }
.hfab { width: 3.4rem; height: 3.4rem; border-radius: 50%; border: 2px solid var(--gold); background: var(--primary); color: var(--primary-ink); display: grid; place-items: center; cursor: pointer; padding: 0; box-shadow: 0 6px 18px rgba(0,0,0,.25); transition: transform .2s; }
.hfab:hover { transform: scale(1.06); }
.hfab svg { width: 1.7rem; height: 1.7rem; }
.hpanel { position: absolute; bottom: 4.2rem; inset-inline-end: 0; width: min(21rem, calc(100vw - 2.2rem)); max-height: min(30rem, 70vh); display: flex; flex-direction: column; background: var(--surface, #fff); border: 1px solid var(--gold); border-radius: 18px; box-shadow: 0 12px 34px rgba(0,0,0,.28); overflow: hidden; animation: hpop .2s ease; }
.hpanel[hidden] { display: none; }
@keyframes hpop { from { opacity: 0; transform: translateY(8px) scale(.97); } to { opacity: 1; transform: none; } }
.hhead { display: flex; align-items: center; gap: .6rem; padding: .7rem .9rem; background: var(--primary); color: var(--primary-ink); }
.hhead b { flex: 1; } .hbot svg { width: 1.8rem; height: 1.8rem; display: block; }
.hx { background: none; border: 0; color: inherit; font-size: 1.5rem; line-height: 1; cursor: pointer; padding: 0 .3rem; box-shadow: none; }
.hbody { padding: .8rem; overflow-y: auto; display: flex; flex-direction: column; gap: .5rem; }
.hbubble { background: var(--green-soft); border-radius: 14px; padding: .6rem .8rem; line-height: 1.6; }
.hme { align-self: flex-end; background: var(--gold); color: #1a1a1a; border-radius: 14px; padding: .45rem .8rem; font-weight: 600; }
.hq { text-align: start; background: var(--surface, #fff); border: 1px solid var(--line, #d9d4c4); border-radius: 12px; padding: .5rem .8rem; cursor: pointer; font-weight: 600; }
.hq:hover { border-color: var(--gold); }
.hlinks { display: flex; flex-wrap: wrap; gap: .4rem; margin-top: .3rem; }
@media (prefers-reduced-motion: reduce) { .hpanel { animation: none; } }
.wabtn { background: #25d366; border-color: #25d366; color: #073b1d; font-weight: 700; display: inline-flex; align-items: center; gap: .4rem; }
.wabtn:hover { background: #1fbd5a; }
.wabtn .muted2 { font-weight: 500; }
.btnlogo { height: 1.2em; width: auto; display: block; }
.paybadge.logo { background: #fff !important; border: 1px solid var(--line, #d9d4c4); padding: 3px; }
.paybadge.logo img { width: 100%; height: 100%; object-fit: contain; display: block; }
.hmore { align-self: flex-start; font-weight: 600; margin-top: .2rem; }
.paybadge.logo.dark { background: #111 !important; border-color: #111; } .paybadges .paybadge+.paybadge, .pm h3 .paybadge+.paybadge { margin-inline-start: -.2rem; }
.wabtn, .wabtn:hover { background: #fff; border: 2px solid #25d366; color: #0b4d26; }
.wabtn:hover { background: #effbf3; }
.btnlogo { height: 1.35em; }

/* ---- footer: plain, nothing under the links (the green band is switched off; delete this line's display:none to bring it back) ---- */
.footband { display: none; }
.foot { padding-bottom: 2.4rem; }

/* ---- subscription page: steps, method tabs, copy buttons ---- */
.stephead { display: flex; align-items: center; gap: .6rem; margin: 1.6rem 0 .8rem; }
.paystatus .stline { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; font-size: 1.05rem; }
.daybar { height: 8px; border-radius: 99px; background: rgba(0,0,0,.1); margin: .6rem 0 .4rem; overflow: hidden; }
.daybar i { display: block; height: 100%; background: var(--primary); border-radius: 99px; }
.mtabs { display: grid; grid-template-columns: repeat(4, 1fr); gap: .6rem; margin-bottom: .8rem; }
.mtab { display: flex; flex-direction: column; align-items: center; gap: .4rem; padding: .7rem .4rem; border: 1px solid var(--line); background: var(--surface); color: var(--ink); border-radius: 14px; font: inherit; font-weight: 600; font-size: .9rem; cursor: pointer; text-align: center; }
.mtab .paybadge { width: 44px; height: 44px; }
.mtab.on { border-color: var(--primary); box-shadow: 0 0 0 2px var(--primary); background: var(--fresh-bg); }
.mtab:focus-visible, .cpy:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
@media (max-width: 560px) { .mtabs { grid-template-columns: repeat(2, 1fr); } }
.sendamt { display: flex; justify-content: space-between; align-items: center; gap: 1rem; background: var(--gold-soft); border: 1px solid var(--gold); border-radius: 12px; padding: .7rem 1rem; margin-bottom: .8rem; }
.sendamt b { font-size: 1.5rem; }
.pline { align-items: center; }
.pline b { flex: 1; }
.cpy { border: 1px solid var(--line); background: var(--surface); color: var(--ink); border-radius: 999px; padding: .2rem .7rem; font: inherit; font-size: .8rem; cursor: pointer; flex: none; }
.cpy.done { background: var(--primary); color: #fff; border-color: var(--primary); }
.mbg { display: flex; gap: .3rem; justify-content: center; }
.mtab .mbg .paybadge { width: 38px; height: 38px; }

.filepick { display: flex; align-items: center; gap: .8rem; flex-wrap: wrap; position: relative; }
.filebtn { display: inline-block; cursor: pointer; border: 1px solid var(--primary); color: var(--primary); background: var(--surface); border-radius: 999px; padding: .55rem 1.1rem; font-weight: 600; margin: 0; }
.filebtn:hover { background: var(--fresh-bg); }
.srfile { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
.srfile:focus-visible + * , .filepick:focus-within .filebtn { outline: 3px solid var(--gold); outline-offset: 2px; }

/* ---- credits page ---- */
.crgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; margin: 1rem 0; }
.crcard { display: flex; gap: 1rem; align-items: flex-start; margin: 0; }
.crcard h3 { margin: 0 0 .3rem; } .crcard p { margin: 0 0 .5rem; }
.crcard .ico { flex: none; }
.crnote { margin-top: 1rem; }
.crsign { font-weight: 600; color: var(--primary); margin-bottom: 0; }

/* ---- teacher notification badges ---- */
.nbadge { font-style: normal; display: inline-grid; place-items: center; min-width: 1.3rem; height: 1.3rem; padding: 0 .35rem; margin-inline-start: .45rem; border-radius: 99px; background: #e8564a; color: #fff; font-size: .72rem; font-weight: 700; line-height: 1; }
#tabbar a { position: relative; } #tabbar .nbadge { position: absolute; top: 2px; inset-inline-end: calc(50% - 1.6rem); margin: 0; }
.tabs .nbadge { margin-inline-start: .4rem; }
body.nosearch .gsearch, body.nosearch .gsearch-gap { display: none; }

/* ---- login / sign up: split design ---- */
.authwrap { display: grid; grid-template-columns: 1fr 1fr; max-width: 900px; margin: 2rem auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgba(12,63,49,.18); border: 1px solid var(--line); background: var(--surface); }
.authside { justify-content: space-between; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64' fill='none' stroke='%23d9b45a' stroke-width='1' opacity='.5'%3E%3Crect x='18' y='18' width='28' height='28'/%3E%3Crect x='18' y='18' width='28' height='28' transform='rotate(45 32 32)'/%3E%3C/svg%3E") center/64px repeat, #0c3f31; color: #fff; padding: 2.2rem 2rem; display: flex; flex-direction: column; gap: 1rem; margin: 0; border: 0; border-radius: 0; }
.authside::before, .authside::after { display: none; }
.authlogo { display: flex; align-items: center; gap: .6rem; color: #fff; text-decoration: none; font-family: var(--font-display, serif); font-size: 1.5rem; font-weight: 700; }
.authside h2 { color: #fff; font-size: 2rem; margin: 1.5rem 0 0; }
.authside p { color: rgba(255,255,255,.85); margin: 0; line-height: 1.6; }
.authpts { list-style: none; padding: 0; margin: 0; display: grid; gap: .6rem; }
.authpts li { display: flex; gap: .6rem; align-items: center; color: #f3e3b0; }
.authpts li::before { content: ""; width: .6rem; height: .6rem; background: #d9b45a; transform: rotate(45deg); flex: none; }
.authwrap .authbox { max-width: none; margin: 0; border: 0; border-radius: 0; padding: 2.2rem 2rem; background: var(--surface); }
.authh { font-size: 1.8rem; margin: 0 0 1rem; }
.ferr { color: var(--red); font-size: .85rem; min-height: 0; margin-top: .25rem; }
input.bad { border-color: var(--red); }
.googlebtn { width: 100%; display: flex; align-items: center; justify-content: center; gap: .6rem; padding: .7rem 1rem; border: 1px solid var(--line); background: #fff; color: #1f1f1f; border-radius: 999px; font: inherit; font-weight: 600; cursor: pointer; }
.googlebtn:hover { background: #f6f6f6; }
.author { display: flex; align-items: center; gap: .8rem; color: var(--muted); font-size: .85rem; margin: 1rem 0; }
.author::before, .author::after { content: ""; flex: 1; height: 1px; background: var(--line); }
button.busy { opacity: .85; cursor: progress; }
.spin { display: none; width: 1rem; height: 1rem; border: 2px solid rgba(255,255,255,.45); border-top-color: #fff; border-radius: 50%; animation: authspin .8s linear infinite; margin-inline-end: .5rem; vertical-align: -2px; }
button.busy .spin { display: inline-block; }
@keyframes authspin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .spin { animation-duration: 2s; } }
@media (max-width: 760px) {
  .authwrap { grid-template-columns: 1fr; margin: 1rem auto; }
  .authside { padding: 1.3rem 1.4rem; gap: .5rem; }
  .authside h2 { margin-top: .6rem; font-size: 1.5rem; }
  .authpts { display: none; }
}

/* Google sign-in button (follows Google's material button look) */
.googlebtn { height: 44px; border: 1px solid #747775; border-radius: 22px; background: #fff; color: #1f1f1f; font-weight: 500; font-size: .95rem; padding: 0 1rem; }
.googlebtn:hover { background: #f8f9fa; box-shadow: 0 1px 2px rgba(60,64,67,.3); }
.gicon { width: 20px; height: 20px; flex: none; display: block; }

/* ---- login / sign up: simple centered card ---- */
.authwrap { display: block; max-width: 440px; margin: 2rem auto; border: 0; box-shadow: none; background: transparent; overflow: visible; }
.authwrap .authbox { border: 1px solid var(--line); border-radius: 18px; padding: 1.8rem 1.8rem 1.4rem; box-shadow: 0 14px 36px rgba(12,63,49,.12); }
.authwrap .authlogo { display: flex; justify-content: center; align-items: center; gap: .6rem; color: var(--primary); font-size: 1.5rem; margin-bottom: 1rem; }
.authwrap .authh { text-align: center; font-size: 1.5rem; margin-bottom: 1.2rem; }
@media (max-width: 760px) { .authwrap { margin: 1rem auto; } .authwrap .authbox { padding: 1.4rem 1.2rem 1.2rem; } }

/* ---- login / sign up: tidy spacing ---- */
body.onauth .hdrtools .loginlink, body.onauth .hdrtools .btn.gold { display: none; }
.authwrap { max-width: 420px; margin: 1.2rem auto 2rem; }
.authwrap .authbox { padding: 1.5rem 1.6rem 1.2rem; }
.authwrap .authh { margin-bottom: 1rem; }
.authwrap .authlogo { margin: 0 0 1rem; padding-bottom: .9rem; border-bottom: 1px solid var(--line); }
@media (min-width: 900px) { .authwrap .authlogo { display: none; } .authwrap .authh { margin-top: .2rem; } }
@media (max-width: 760px) { .authwrap { margin: 1.2rem auto 1.5rem; } }

/* ---- login / sign up: green side + compact form (computer); simple card on phones ---- */
.authside { display: none; }
body.onauth #app { min-height: 0; }
@media (min-width: 900px) {
  .authwrap { display: grid; grid-template-columns: 5fr 7fr; max-width: 860px; min-height: 420px; margin: .8rem auto; border-radius: 18px; overflow: hidden; border: 1px solid var(--line); box-shadow: 0 18px 44px rgba(12,63,49,.16); background: var(--surface); }
  .authside { display: flex; flex-direction: column; justify-content: space-between; gap: 1rem; padding: 1.8rem 1.6rem; color: #fff; border-radius: 0; margin: 0; border: 0; background: radial-gradient(circle at 50% 45%, #14583f 0%, #0c3f31 70%); }
  .authside .authlogo { display: flex; color: #fff; margin: 0; padding: 0; border: 0; justify-content: flex-start; font-size: 1.35rem; }
  .authside .logo .lstar { stroke: #d9b45a; } .authside .logo .tick { stroke: #fff; }
  .authverse { text-align: center; }
  .av-ar { font-family: "Amiri Quran", "Amiri", serif; font-size: 1.9rem; line-height: 1.9; color: #f3e3b0; margin: 0; }
  .av-tr { margin: .3rem 0 0; color: rgba(255,255,255,.85); font-size: .95rem; }
  .av-ref { margin: .5rem 0 0; color: #d9b45a; font-size: .85rem; }
  .authpts { list-style: none; padding: 0; margin: 0; display: grid; gap: .5rem; font-size: .92rem; }
  .authpts li { display: flex; gap: .55rem; align-items: center; color: #f3e3b0; }
  .authpts li::before { content: ""; width: .5rem; height: .5rem; background: #d9b45a; transform: rotate(45deg); flex: none; }
  .authwrap .authbox { display: flex; flex-direction: column; justify-content: center; overflow-y: auto; border: 0; border-radius: 0; box-shadow: none; padding: 1rem 1.8rem; margin: 0; }
  .pwrow { display: grid; grid-template-columns: 1fr 1fr; gap: .7rem; }
  .authwrap .authbox label { margin-top: .35rem; font-size: .85rem; }
  .authwrap .authbox input { padding: .36rem .65rem; font-size: .92rem; }
  .authwrap .googlebtn { height: 36px; }
  .authwrap .authh { margin: 0 0 .4rem; font-size: 1.3rem; }
  .authwrap .author { margin: .5rem 0 .1rem; }
  .authwrap .authbox form p { margin-top: .35rem; margin-bottom: .35rem; }
  .authwrap .authbox > p { margin: .3rem 0 0; }
  .authwrap .authbox .authlogo { display: none; }
  .authwrap .authh { font-size: 1.4rem; margin: 0 0 .8rem; }
  .authwrap .authbox label { margin-top: .5rem; font-size: .9rem; }
  .authwrap .authbox input { padding: .5rem .75rem; }
  .authwrap .googlebtn { height: 40px; }
  .authwrap .author { margin: .7rem 0 .2rem; }
  .authwrap .authbox p { margin-top: .5rem; margin-bottom: .5rem; }
  .authwrap .ferr { font-size: .8rem; }
  .authwrap .passhint { display: none; }
  .authwrap .authh { margin: 0 0 .5rem; }
}

@media (min-width: 900px) { .authside { padding: 1.3rem 1.4rem; } .av-ar { font-size: 1.7rem; line-height: 1.7; } .authpts { gap: .35rem; font-size: .88rem; } }
@media (min-width: 900px) {
  .authwrap .authbox input { height: 34px; min-height: 0; padding-top: 0; padding-bottom: 0; }
  .authwrap .authbox label { margin-top: .3rem; margin-bottom: .15rem; }
  .authwrap .authbox .pwtoggle { padding: .2rem .4rem !important; }
  .authwrap .authbox form #authbtn { padding-top: .5rem; padding-bottom: .5rem; }
  .authwrap .authbox form p { margin-top: .25rem; margin-bottom: .25rem; }
  .authwrap .ferr:empty { display: none; }
}
@media (min-width: 900px) and (max-height: 700px) {
  .authwrap { margin: .4rem auto; min-height: 0; }
  .authwrap .authbox { padding: .7rem 1.6rem; }
  .authwrap .authh { font-size: 1.15rem; margin-bottom: .3rem; }
  .authwrap .authbox input { height: 32px; }
  .authwrap .googlebtn { height: 32px; }
  .authwrap .authbox label { margin-top: .2rem; font-size: .8rem; }
  .authwrap .author { margin: .3rem 0 0; }
  .authwrap .authbox form p, .authwrap .authbox > p { margin-top: .2rem; margin-bottom: .2rem; font-size: .85rem; }
  .authwrap .authbox form #authbtn { padding-top: .4rem; padding-bottom: .4rem; }
  .authpts { display: none; }
}
@media (min-width: 900px) and (max-height: 700px) { .authverse { margin: auto 0; } }
@media (min-width: 900px) and (max-height: 700px) {
  .authwrap { min-height: calc(100vh - 66px - 1.7rem); margin: .5rem auto; }
  .authwrap .authbox { padding: .8rem 1.7rem; }
  .authwrap .authbox input { height: 35px; }
  .authwrap .googlebtn { height: 36px; }
  .authwrap .authbox label { margin-top: .3rem; font-size: .84rem; }
  .authwrap .authh { font-size: 1.25rem; margin-bottom: .45rem; }
  .authwrap .author { margin: .45rem 0 .1rem; }
  .authwrap .authbox form p, .authwrap .authbox > p { margin-top: .3rem; margin-bottom: .3rem; }
  .authwrap .authbox form #authbtn { padding-top: .5rem; padding-bottom: .5rem; }
}
@media (min-width: 900px) {
  .pwrow { display: block; }
  .av-ar { line-height: 2; margin-bottom: .5rem; }
  .av-tr { margin-top: .7rem; }
}
@media (min-width: 900px) and (max-height: 700px) {
  .authwrap .authbox { padding: .6rem 1.7rem; }
  .authwrap .authh { margin-bottom: .3rem; }
  .authwrap .authbox input { height: 33px; }
  .authwrap .googlebtn { height: 33px; }
  .authwrap .authbox label { margin-top: .22rem; margin-bottom: .1rem; font-size: .8rem; }
  .authwrap .author { margin: .3rem 0 0; }
  .authwrap .authbox form p, .authwrap .authbox > p { margin-top: .22rem; margin-bottom: .22rem; font-size: .84rem; }
  .authwrap .authbox form #authbtn { padding-top: .4rem; padding-bottom: .4rem; margin-top: .1rem; }
}
@media (min-width: 900px) { .av-ar { line-height: 2.3; margin-bottom: 1rem; } .av-tr { margin-top: .6rem; line-height: 1.5; } }
@media (min-width: 900px) { .authside .authverse .av-ar { line-height: 2.2; margin: 0 0 .9rem; } .authside .authverse .av-tr { margin: 0; line-height: 1.5; } .authside .authverse .av-ref { margin-top: .6rem; } }

/* ---- email confirmed page ---- */
.confirmbox { max-width: 440px; margin: 2.5rem auto; text-align: center; padding: 2rem 1.6rem; }
.confirmbox h1 { font-size: 1.6rem; margin: .8rem 0 .4rem; }
.okmark { width: 76px; height: 76px; margin: 0 auto; color: var(--primary); }
.okmark svg { width: 100%; height: 100%; }
.okmark circle { stroke-dasharray: 151; stroke-dashoffset: 151; animation: okdraw .6s ease forwards; }
.okmark path { stroke-dasharray: 40; stroke-dashoffset: 40; animation: okdraw .4s .45s ease forwards; }
@keyframes okdraw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .okmark circle, .okmark path { animation: none; stroke-dashoffset: 0; } }

/* ---- renew section (collapsed for active students) ---- */
.renewbox { margin: 1rem 0; }
.renewbox > summary { cursor: pointer; list-style: none; display: inline-block; padding: .65rem 1.1rem; border: 1px solid var(--gold, #c9a24a); border-radius: 999px; font-weight: 600; background: var(--surface); }
.renewbox > summary::-webkit-details-marker { display: none; }
.renewbox > summary::after { content: " \25BE"; }
.renewbox[open] > summary::after { content: " \25B4"; }
.renewbox[open] > summary { margin-bottom: .5rem; }

/* ---- profile ---- */
.ic-user { --g: linear-gradient(135deg, #c79bff, #6a35c9); }
a.who { text-decoration: none; color: inherit; border-radius: .6rem; }
a.who:hover .whoname { text-decoration: underline; }
.profbtn { width: 2.3rem; height: 2.3rem; flex: none; display: grid; place-items: center; border-radius: 50%; background: var(--hero-gold); color: #2b2208; font-weight: 700; text-decoration: none; border: 2px solid transparent; }
.profbtn:hover, .profbtn:focus-visible { border-color: var(--primary); }
.profile { max-width: 560px; margin: 0 auto; display: grid; gap: 1rem; }
.profile .card { margin: 0; }
.profile h3 { margin: 0 0 .5rem; }
.profhead { display: flex; align-items: center; gap: 1rem; }
.profhead h1 { font-size: 1.4rem; margin: 0 0 .15rem; overflow-wrap: anywhere; }
.avatar.big { width: 3.6rem; height: 3.6rem; font-size: 1.5rem; }
.profrow { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .45rem 0; border-top: 1px solid var(--line, rgba(0,0,0,.08)); }
.profrow:first-of-type { border-top: 0; }
.profile .card.danger { border-color: #c0392b55; }
.dangerbtn { background: #b3261e; color: #fff; border-color: #b3261e; }
.dangerbtn:disabled { opacity: .45; }

/* ---- pen-to-edit fields ---- */
.fldview { display: flex; align-items: center; justify-content: space-between; gap: .8rem; }
.fldview > span { overflow-wrap: anywhere; }
.penbtn { flex: none; width: 2.2rem; height: 2.2rem; padding: 0; display: grid; place-items: center; border-radius: 50%; }
.fldedit input { width: 100%; }
.fldbtns { display: flex; gap: .6rem; margin-top: .6rem; }

/* ---- student home: Today card, streak ---- */
.ic-clock { --g: linear-gradient(135deg, #ffcf6b, #e08a12); }
.streak { display: inline-flex; align-items: center; gap: .4rem; margin: .3rem 0 .2rem; padding: .3rem .8rem; border-radius: 999px; background: rgba(240, 210, 138, .16); color: var(--hero-gold, #f0d28a); font-weight: 700; font-size: .95rem; }
.streak svg { color: #ffb347; }
.today { margin: 1rem 0; }
.today h2 { margin: 0 0 .6rem; font-size: 1.25rem; }
.trow { display: flex; align-items: center; gap: .8rem; padding: .65rem 0; border-top: 1px solid var(--line, rgba(0,0,0,.08)); }
.trow:first-of-type { border-top: 0; }
.trow .ico { flex: none; }
.trow .grow { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.trow .btn { flex: none; }
.weekline { margin: .5rem 0 .4rem; padding-top: .7rem; border-top: 1px solid var(--line, rgba(0,0,0,.08)); color: var(--muted, #667); font-size: .95rem; }

/* ---- gentle reminder banner ---- */
.ic-leaf { --g: linear-gradient(135deg, #7bd88f, #2f9e55); }
.gentle { display: flex; align-items: center; gap: .9rem; margin: 1rem 0; padding: .9rem 1.1rem; border-radius: 14px; background: var(--gold-soft, #f6ecd0); border: 1px solid rgba(180, 138, 44, .35); }
.gentle .ico { flex: none; }
.gentle .gtext { margin: 0; font-size: 1.02rem; line-height: 1.6; color: var(--ink, #1f2a26); }
.gentle small { display: block; margin-top: .15rem; color: var(--muted, #667); }
.ringtxt b.bism { font-size: 1.35rem; }
[dir="rtl"] .ringtxt b.bism { font-size: 1.5rem; line-height: 1.6; }

/* ---- goals page ---- */
.ptitle { margin: 0; font-size: 1.9rem; }
.juzband { margin: 1rem 0 1.4rem; }
.jbhead h2 { margin: 0 0 .2rem; }
.jbhead p { margin: 0 0 .9rem; }
.juzgrid { display: grid; grid-template-columns: repeat(10, 1fr); gap: .5rem; }
.jz { position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; gap: .1rem; padding: .5rem .2rem .65rem; border-radius: 10px; background: var(--surface-2, #f3ecd9); border: 1px solid transparent; }
.jz small { font-size: .7rem; color: var(--muted, #667); }
.jz b { font-size: 1rem; color: var(--ink, #1f2a26); }
.jz i { position: absolute; inset-inline-start: 0; bottom: 0; height: 5px; background: linear-gradient(90deg, var(--gold), var(--hero-gold)); border-radius: 0 3px 3px 0; }
.jz.part { background: #fbf3dc; border-color: rgba(180, 138, 44, .45); }
.jz.full { background: var(--primary); border-color: var(--primary); }
.jz.full small, .jz.full b { color: #fff; }
.jz.full i { background: var(--hero-gold); }
@media (max-width: 900px) { .juzgrid { grid-template-columns: repeat(5, 1fr); } }
@media (max-width: 420px) { .juzgrid { gap: .4rem; } .jz b { font-size: .92rem; } }
.gsechead { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .4rem 1rem; margin: 1.4rem 0 .2rem; }
.gsechead h2 { margin: 0; font-size: 1.3rem; }
.gsechead .legend { margin: 0; }
.ghead { align-items: center; }
.gnum { flex: none; width: 2.4rem; height: 2.4rem; display: grid; place-items: center; border-radius: 50%; background: var(--surface-2, #f3ecd9); color: var(--primary); font-weight: 700; font-size: 1.05rem; }
.gtitle { flex: 1; min-width: 0; }
.gtitle h2 { margin: .05rem 0 .1rem; }
.gcount { display: block; color: var(--muted, #667); font-size: .88rem; }
.goal.current { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(15, 76, 58, .08); }
.goal.current .gnum { background: var(--primary); color: #fff; }
.goal.complete .gnum { background: var(--green, #1f8a5c); color: #fff; }
.mygoals h2 { font-size: 1.3rem; }
@media (max-width: 520px) {
  .ghead { flex-wrap: wrap; }
  .ghead .gstat { flex-basis: 100%; margin-inline-start: 3.4rem; }
}

/* ---- goals: landing + sub pages ---- */
.ic-flag { --g: linear-gradient(135deg, #ff8fb1, #e0366b); }
.goalshero .hero2-text p { max-width: 30rem; }
.gchoose { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1.2rem 0; }
@media (max-width: 700px) { .gchoose { grid-template-columns: 1fr; } }
.gchoice { position: relative; display: flex; align-items: center; gap: 1rem; padding: 1.3rem 1.2rem; border-radius: 18px; background: var(--surface); border: 1px solid rgba(180, 138, 44, .4); text-decoration: none; color: inherit; box-shadow: 0 6px 18px rgba(15, 76, 58, .07); transition: transform .15s, box-shadow .15s, border-color .15s; }
.gchoice:hover, .gchoice:focus-visible { transform: translateY(-2px); border-color: var(--primary); box-shadow: 0 10px 24px rgba(15, 76, 58, .13); }
.gchoice .ico { flex: none; width: 3.4rem; height: 3.4rem; border-radius: 16px; }
.gchoice .ico svg { width: 26px; height: 26px; }
.gchoice > div { flex: 1; min-width: 0; }
.gchoice h2 { margin: 0 0 .2rem; font-size: 1.25rem; }
.gchoice p { margin: 0 0 .5rem; color: var(--muted, #667); line-height: 1.5; }
.gmeta { display: inline-block; padding: .2rem .7rem; border-radius: 999px; background: var(--gold-soft, #f6ecd0); color: var(--gold-ink, #7a5a12); font-size: .85rem; font-weight: 600; }
.go::after, .backlink::before { content: "\203A"; font-size: 1.8rem; line-height: 1; }
.go { flex: none; color: var(--primary); }
[dir="rtl"] .go::after { content: "\2039"; }
.backlink { display: inline-flex; align-items: center; gap: .35rem; font-weight: 600; color: var(--primary); }
.backlink::before { content: "\2039"; font-size: 1.5rem; }
[dir="rtl"] .backlink::before { content: "\203A"; }
.tgoal { margin: 1rem 0; padding: 1.2rem 1.3rem; }
.tgoal .gstat .pct { font-size: 1.5rem; color: var(--primary); }
.tgoal .goalbar { margin: .9rem 0 1.1rem; }
.tgoal .goalbar span { display: none; }
.stgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: .7rem; margin: .8rem 0 0; }
.stile { position: relative; border-radius: 14px; background: var(--surface-2, #f3ecd9); border: 1px solid transparent; }
.stile .stmain { display: flex; flex-direction: column; align-items: center; gap: .15rem; padding: .9rem .5rem .8rem; text-align: center; text-decoration: none; color: inherit; }
.stile b { font-size: 1rem; }
.stile small { color: var(--muted, #667); font-size: .8rem; }
.sicon2 { width: 2.2rem; height: 2.2rem; display: grid; place-items: center; border-radius: 50%; background: rgba(0,0,0,.06); color: var(--muted, #667); margin-bottom: .25rem; }
.sicon2 svg { width: 18px; height: 18px; }
.stile.done { background: #e4f3ea; border-color: rgba(31, 138, 92, .4); }
.stile.done .sicon2 { background: var(--green, #1f8a5c); color: #fff; }
.stile.prog { background: #fbf3dc; border-color: rgba(180, 138, 44, .5); }
.stile.prog .sicon2 { background: var(--gold); color: #fff; }
.stile.next { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(15, 76, 58, .14); }
.nexttag { font-style: normal; margin-top: .3rem; padding: .15rem .7rem; border-radius: 999px; background: var(--primary); color: #fff; font-size: .78rem; font-weight: 700; }
.stile .xbtn { position: absolute; top: .3rem; inset-inline-end: .3rem; }
details.tgoal > summary { list-style: none; cursor: pointer; }
details.tgoal > summary::-webkit-details-marker { display: none; }
details.tgoal[open] .goalopen b { display: inline-block; transform: rotate(180deg); }
.mygoals { margin-top: 1.2rem; }

/* ---- goal tiles: reveal on scroll, glow, locked ---- */
.stile.rv { opacity: 0; transform: translateY(12px); transition: opacity .45s ease, transform .45s ease, box-shadow .2s, border-color .2s; transition-delay: calc(var(--i, 0) * 45ms), calc(var(--i, 0) * 45ms), 0s, 0s; }
.stile.rv.in { opacity: 1; transform: none; }
.stile.rv.in:not(.locked):hover, .stile.rv.in:not(.locked):focus-within { transform: translateY(-3px); transition-delay: 0s; border-color: var(--hero-gold, #e5c46b); box-shadow: 0 0 0 2px var(--hero-gold, #e5c46b), 0 10px 26px rgba(201, 162, 74, .5); }
.stile.next { animation: nextglow 2.4s ease-in-out infinite; }
@keyframes nextglow { 0%, 100% { box-shadow: 0 0 0 3px rgba(15, 76, 58, .14); } 50% { box-shadow: 0 0 0 5px rgba(229, 196, 107, .55), 0 0 22px rgba(229, 196, 107, .55); } }
.stile.locked { background: var(--surface-2, #f3ecd9); opacity: .6; cursor: not-allowed; filter: grayscale(.35); }
.stile.rv.in.locked { opacity: .6; }
.stile.locked .stmain { cursor: not-allowed; }
.stile.locked .sicon2 { background: rgba(0, 0, 0, .08); }
.stile.shake { animation: tshake .4s; }
@keyframes tshake { 20%, 60% { transform: translateX(-5px); } 40%, 80% { transform: translateX(5px); } }
@media (prefers-reduced-motion: reduce) {
  .stile.rv { opacity: 1; transform: none; transition: none; }
  .stile.next, .stile.shake { animation: none; }
}

/* ---- goals: a bit more compact so there is less scrolling ---- */
.ptitle { font-size: 1.55rem; }
.tgoal { padding: .9rem 1rem; margin: .7rem 0; }
.tgoal .ghead h2 { font-size: 1.1rem; }
.tgoal .gcount { font-size: .8rem; }
.tgoal .gstat .pct { font-size: 1.2rem; }
.tgoal .goalbar { margin: .6rem 0 .7rem; height: 10px; }
.gnum { width: 2rem; height: 2rem; font-size: .95rem; }
.stgrid { grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: .5rem; margin-top: .5rem; }
.stile { border-radius: 12px; }
.stile .stmain { padding: .55rem .3rem .5rem; gap: .05rem; }
.stile b { font-size: .88rem; line-height: 1.25; }
.stile small { font-size: .72rem; }
.sicon2 { width: 1.7rem; height: 1.7rem; margin-bottom: .15rem; }
.sicon2 svg { width: 15px; height: 15px; }
.nexttag { margin-top: .2rem; padding: .1rem .55rem; font-size: .7rem; }
@media (max-width: 520px) { .stgrid { grid-template-columns: repeat(3, 1fr); } .gchoice { padding: 1rem; } }
@media (max-width: 520px) { .tgoal.current .ghead { flex-wrap: nowrap; } .tgoal.current .ghead .gstat { flex-basis: auto; margin-inline-start: 0; } }

/* ---- goal cards: whole card opens and closes with an arrow ---- */
details.tgoal > summary { position: relative; display: block; }
details.tgoal .ghead { padding-inline-end: 2.7rem; }
.gchev { position: absolute; top: .05rem; inset-inline-end: 0; width: 2rem; height: 2rem; display: grid; place-items: center; border-radius: 50%; border: 1.5px solid var(--primary); color: var(--primary); background: var(--surface); transition: background .2s, transform .25s; }
.gchev::before { content: ""; width: .5rem; height: .5rem; border-inline-end: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: translateY(-2px) rotate(45deg); }
details.tgoal[open] > summary .gchev { transform: rotate(180deg); background: var(--primary); color: #fff; }
details.tgoal > summary:hover .gchev { background: var(--primary); color: #fff; }
details.tgoal.current { border: 2px solid var(--primary); box-shadow: 0 0 0 4px rgba(15, 76, 58, .08), 0 8px 22px rgba(15, 76, 58, .1); }
details.tgoal.complete { border: 1.5px solid rgba(31, 138, 92, .55); }
details.tgoal.locked { border: 1.5px dashed rgba(0, 0, 0, .25); }
details.tgoal:not([open]) > summary .goalbar { margin-bottom: .1rem; }
@media (max-width: 520px) { details.tgoal .ghead .gstat { margin-inline-start: 2.6rem; } }

/* ---- Arabic typography: modern, friendly fonts instead of the classical serif ---- */
:root[dir="rtl"] {
  --font-ui: "Tajawal", "IBM Plex Sans Arabic", system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif;
  --font-title: "Cairo", "Tajawal", "IBM Plex Sans Arabic", system-ui, sans-serif;
}
:root[dir="rtl"] body { font-size: 1.1rem; line-height: 1.85; }
:root[dir="rtl"] h1, :root[dir="rtl"] h2, :root[dir="rtl"] h3 { line-height: 1.5; font-weight: 700; }
:root[dir="rtl"] .btn, :root[dir="rtl"] button, :root[dir="rtl"] input, :root[dir="rtl"] select, :root[dir="rtl"] textarea { font-family: inherit; }
:root[dir="rtl"] small, :root[dir="rtl"] .small { line-height: 1.7; font-size: max(.9em, .9rem); }
:root[dir="rtl"] .hero2 h1 { font-size: clamp(1.8rem, 3.6vw, 2.5rem); line-height: 1.45; }
:root[dir="rtl"] .sample .verified { white-space: nowrap; }

/* ---- goals builder (teacher) ---- */
.gbgoal { display: flex; align-items: center; gap: .9rem; flex-wrap: wrap; margin: .7rem 0; padding: .8rem 1rem; }
.gbbtns { display: inline-flex; gap: .4rem; flex-wrap: wrap; }
.gbbtns button { padding: .35rem .8rem; }
.gbstep { display: flex; align-items: center; gap: .7rem; flex-wrap: wrap; padding: .5rem 0; border-top: 1px solid var(--line, rgba(0,0,0,.08)); }
.gbstep:first-of-type { border-top: 0; }
.gbstep .gbbtns { margin-inline-start: auto; }
.gbn { width: 1.8rem; height: 1.8rem; display: grid; place-items: center; border-radius: 50%; background: var(--surface-2, #f3ecd9); font-weight: 700; font-size: .85rem; }
.gbpick { display: flex; gap: .6rem; flex-wrap: wrap; }
.gbpick select { flex: 1; min-width: 180px; }
.gbctl { display: flex; gap: .8rem; flex-wrap: wrap; align-items: end; margin: .4rem 0 1rem; }
.gbctl label { display: grid; gap: .2rem; font-size: .9rem; }
.gbctl input { width: 5.5rem; }
.gbchead { margin: .9rem 0 .3rem; padding: .45rem .8rem; border-radius: 10px; background: #e4f3ea; border: 1px solid rgba(31, 138, 92, .4); font-size: .92rem; }
.gbwarn { font-style: normal; margin-inline-start: .5rem; padding: .05rem .5rem; border-radius: 999px; background: #fbe3df; color: #9a2a1b; font-size: .78rem; font-weight: 700; }
.gbayah { position: relative; display: flex; gap: .7rem; align-items: flex-start; padding: .35rem .6rem; }
.gbnum { flex: none; min-width: 2rem; color: var(--gold-ink, #7a5a12); font-weight: 700; }
.gbtxt { font-family: var(--font-quran); font-size: 1.35rem; line-height: 2; direction: rtl; text-align: right; flex: 1; }
.gbsec { position: absolute; top: -.15rem; inset-inline-end: .6rem; font-style: normal; font-size: .72rem; font-weight: 700; padding: .05rem .5rem; border-radius: 999px; background: var(--green, #1f8a5c); color: #fff; }
.gbcut { display: block; width: 100%; height: 14px; margin: 0; padding: 0; border: 0; background: transparent; cursor: pointer; position: relative; }
.gbcut::before { content: ""; position: absolute; inset-inline: 0; top: 50%; border-top: 1px dashed rgba(0, 0, 0, .18); }
.gbcut:hover::before { border-top: 2px solid var(--gold); }
.gbcut.on { height: 26px; }
.gbcut.on::before { border-top: 3px solid var(--primary); }
.gbcut span { position: relative; z-index: 1; display: inline-block; padding: 0 .6rem; background: var(--surface); color: var(--primary); font-size: .8rem; font-weight: 700; }
.gbfoot { margin-top: 1rem; position: sticky; bottom: .6rem; }

/* ---- goal requests, waiting goals, word marks ---- */
.waitgoals h3 { display: flex; align-items: center; gap: .5rem; margin: 0 0 .6rem; }
.waitrow { display: flex; align-items: center; gap: .7rem; flex-wrap: wrap; padding: .45rem 0; border-top: 1px dashed var(--line); }
.waitrow:first-of-type { border-top: 0; }
.goalreqs h3 { margin: 0 0 .6rem; }
.greq { display: flex; align-items: center; gap: .5rem; flex-wrap: wrap; padding: .6rem 0; border-top: 1px solid var(--line); }
.greq:first-of-type { border-top: 0; }
.greq .grow { flex: 1 1 200px; }
.greq input { width: 5.2rem; }
.mw { border-radius: 6px; padding: 0 .12em; }
.marktext .mw { cursor: pointer; }
.marktext .mw:hover { background: var(--gold-soft); }
.mw.hit { background: var(--red-soft); color: var(--red); box-shadow: inset 0 -2px 0 var(--red); }
.mw.vo { cursor: pointer; }
.mw.sel { background: var(--gold-soft); box-shadow: inset 0 -2px 0 var(--gold); }
.mw.playing { background: var(--green-soft); color: var(--green); box-shadow: inset 0 -2px 0 var(--green); }
.aend { color: var(--gold); font-size: .85em; }
.rec .quran-snip.marktext { max-height: none; }
.mline { margin: .2rem 0; } .mline small { display: block; font-family: var(--font-ui, inherit); direction: ltr; font-size: .75rem; }
:root[dir="rtl"] .mline small { direction: rtl; }
.markbox { margin-top: .7rem; padding-top: .6rem; border-top: 1px dashed var(--line); }
.markbox h4 { margin: 0 0 .2rem; }
.markbox .mtext { max-height: none; }
.marker { margin: .3rem 0 .6rem; }
.mpanel { background: var(--surface-2); border-radius: 12px; padding: .7rem .9rem; margin: .4rem 0; }
.mselt { margin-bottom: .5rem; font-weight: 600; }
.quranw { font-family: var(--font-quran); font-size: 1.25rem; font-weight: 400; }
.mpanel audio { width: 100%; margin-top: .6rem; }
.mlist { margin-top: .5rem; }
.mitem { display: flex; align-items: center; gap: .6rem; flex-wrap: wrap; padding: .4rem 0; border-top: 1px solid var(--line); }
.mitem audio { flex: 1 1 200px; max-width: 320px; height: 36px; margin: 0; }
.mkline a { color: var(--red); font-weight: 600; }
.mw .spk { vertical-align: -2px; margin-inline-start: .2em; }
.mw.hit:not(.vo) { cursor: default; }
.mkerr { color: var(--red); font-weight: 600; }
.rangebox { display: flex; gap: 1rem; flex-wrap: wrap; margin: .8rem 0 0; }
.rangebox label { display: flex; align-items: center; gap: .5rem; font-weight: 600; }
.rangebox input { width: 5.5rem; }
.recpanel.locked h3 { display: flex; align-items: center; gap: .5rem; }

/* map tiles: numbers always on the same line, names in a box tall enough for two lines */
.tile { justify-content: flex-start; padding-top: .8rem; padding-bottom: 1rem; }
.tile .tname { display: flex; align-items: center; justify-content: center; min-height: 3.1em; margin-top: .35rem; }

/* goal choice cards: readable in dark mode */
:root[data-theme="dark"] .gchoice { background: var(--surface); color: var(--ink); border-color: rgba(217, 180, 90, .35); }
:root[data-theme="dark"] .gchoice h2 { color: var(--ink); }
:root[data-theme="dark"] .gchoice p { color: var(--muted); }

/* my recordings: each one can be folded with the arrow */
.recfold > summary { list-style: none; cursor: pointer; position: relative; padding-inline-end: 2.8rem; }
.recfold > summary::-webkit-details-marker { display: none; }
.recfold .gchev { top: .1rem; }
details.recfold[open] > summary .gchev { transform: rotate(180deg); background: var(--primary); color: #fff; }
.recfold > summary:hover .gchev { background: var(--primary); color: #fff; }
.recfold .recbody { margin-top: .7rem; }
.recfold.isnew { border-color: var(--red); box-shadow: 0 0 0 2px var(--red-soft); }
.newtag { display: inline-block; margin-inline-end: .5rem; padding: .1rem .55rem; border-radius: 999px; background: var(--red); color: #fff; font-size: .72rem; font-style: normal; font-weight: 700; vertical-align: middle; }
.recfold.isnew .newtag::before { content: ""; display: inline-block; width: .45rem; height: .45rem; margin-inline-end: .35rem; border-radius: 50%; background: #fff; animation: newpulse 1.4s ease-in-out infinite; }
@keyframes newpulse { 50% { opacity: .35; } }
@media (prefers-reduced-motion: reduce) { .recfold.isnew .newtag::before { animation: none; } }
:root[data-theme="dark"] .newtag { color: #3a0d0d; }
:root[data-theme="dark"] .recfold.isnew .newtag::before { background: #3a0d0d; }
.recfold > summary h3 { margin: 0 0 .5rem; }
.recmeta { display: flex; align-items: center; flex-wrap: wrap; gap: .5rem .7rem; }

/* ---- Gold: the calls page and a quiet gold touch ---- */
.plantag { display: inline-block; margin-inline-start: .45rem; padding: .08rem .5rem; border-radius: 999px; background: linear-gradient(135deg, #e6c36a, #c99a2e); color: #3b2a05; font-size: .68rem; font-style: normal; font-weight: 700; letter-spacing: .02em; vertical-align: middle; }
#side .who { flex-wrap: wrap; }
.goldhero { box-shadow: inset 0 3px 0 #d8b04a; }
.callspage { text-align: center; }
.callspage .callshead { justify-content: center; }
.callspage h1 { margin: 0; font-size: 1.5rem; }
.goldedge { border-color: rgba(201, 154, 46, .55); }
.callsbig { margin: .8rem 0 .4rem; }
.callsbig b { display: block; font-size: 3.4rem; line-height: 1; color: var(--primary); }
.callsbig b.none { color: var(--muted); }
.callspage .cdots { justify-content: center; }
.nextcallcard h3, .callhist h3 { margin: 0 0 .5rem; }
.nextcallcard.set { border-color: var(--fresh-bd); }
.nctime { font-size: 1.15rem; font-weight: 600; margin: .2rem 0 .7rem; }
.hrow { display: flex; align-items: center; gap: .6rem; padding: .5rem 0; border-top: 1px solid var(--line); }
.hrow:first-of-type { border-top: 0; }
.hdot { width: .6rem; height: .6rem; border-radius: 50%; flex: none; }
.hdot.used { background: var(--primary); } .hdot.add { background: #d8b04a; }
.nextset { display: inline-flex; align-items: center; gap: .4rem; flex-wrap: wrap; }
.nextset input { max-width: 13.5rem; }
.plantag.silver { background: linear-gradient(135deg, #e4e7ea, #aeb4ba); color: #2b3137; }

/* ---- call booking ---- */
.ctform { display: flex; flex-wrap: wrap; gap: .8rem; align-items: flex-end; }
.ctform label { display: flex; flex-direction: column; gap: .25rem; font-weight: 600; font-size: .9rem; }
.ctform input[type="number"] { width: 5rem; }
.ctday { margin: .7rem 0; }
.ctslots { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .4rem; }
.ctslot { position: relative; display: inline-flex; flex-direction: column; align-items: center; padding: .4rem 1.6rem .4rem .8rem; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
:root[dir="rtl"] .ctslot { padding: .4rem .8rem .4rem 1.6rem; }
.ctslot.booked { border-color: var(--fresh-bd); background: var(--fresh-bg); color: var(--fresh-ink); }
.ctslot small { font-size: .72rem; opacity: .85; }
.ctslot .xbtn { position: absolute; top: .1rem; inset-inline-end: .2rem; }
.slotbtn { padding: .55rem 1rem; border-radius: 12px; border: 1.5px solid var(--primary); background: var(--surface); color: var(--primary); font-weight: 700; cursor: pointer; font: inherit; font-weight: 700; }
.slotbtn:hover, .slotbtn:focus-visible { background: var(--primary); color: #fff; }
.slotbtn:disabled { opacity: .5; }
.bookedcard { border-color: var(--fresh-bd); }
.ctslot { padding-inline-end: 2.1rem; }
.ctslot b { padding-inline-end: .2rem; }

/* compact sidebar: everything fits without a scroll bar on normal screens */
#side { gap: .55rem; padding: .8rem .8rem .9rem; scrollbar-width: thin; }
#side .side-top { padding-bottom: .5rem; }
#side nav { gap: .08rem; }
#side nav a { padding: .3rem .6rem; }
#side .ico { width: 30px; height: 30px; border-radius: 10px; }
#side .ico svg { width: 17px !important; height: 17px !important; }
#side .side-tools { padding-top: .5rem; gap: .05rem; }
#side .toolrow { padding: .25rem .6rem; }
#side .seglabel { margin: .4rem .7rem .2rem; }
#side .seg button { padding: .28rem 0; }
#side .side-bottom { padding: .6rem .2rem 1.2rem; gap: .4rem; }
@media (max-height: 760px) {
  #side { gap: .35rem; padding-top: .6rem; }
  #side nav a { padding: .2rem .55rem; }
  #side .ico { width: 27px; height: 27px; }
  #side .brand { font-size: 1.25rem; }
  #side .toolrow { padding: .15rem .6rem; }
}
@media (min-height: 820px) {
  #side nav a { padding: .45rem .65rem; }
  #side .ico { width: 32px; height: 32px; }
  #side { gap: .8rem; }
}
.gbfinal { display: flex; align-items: center; gap: .4rem; flex-basis: 100%; margin-top: .35rem; font-size: .85rem; color: var(--muted); }
.gbfinal input { width: auto; margin: 0; }

/* gentle motion (only when the device allows motion) */
@media (prefers-reduced-motion: no-preference) {
  @keyframes recpulse { 0% { box-shadow: 0 0 0 0 rgba(200, 60, 50, .55); } 70% { box-shadow: 0 0 0 16px rgba(200, 60, 50, 0); } 100% { box-shadow: 0 0 0 0 rgba(200, 60, 50, 0); } }
  #recbtn.recording { animation: recpulse 1.5s ease-out infinite; }
  @keyframes badgepop { 0% { transform: scale(.4); } 55% { transform: scale(1.45); } 100% { transform: scale(1); } }
  .nbadge.bump { animation: badgepop .55s cubic-bezier(.3, 1.6, .5, 1); }
  @keyframes flicker { 0%, 100% { transform: scale(1) rotate(0); } 30% { transform: scale(1.12, 1.18) rotate(-4deg); } 60% { transform: scale(.95, 1.08) rotate(3deg); } }
  .streak svg { transform-origin: 50% 90%; animation: flicker 1.6s ease-in-out infinite; }
  @keyframes ckring { 0% { box-shadow: 0 0 0 0 rgba(217, 180, 90, .7); } 100% { box-shadow: 0 0 0 26px rgba(217, 180, 90, 0); } }
  .celeb-badge { animation: pop .5s cubic-bezier(.3, 1.5, .5, 1) both, ckring 1.2s .35s ease-out 2; }
}

/* students: list and profile */
.stav { width: 2.8rem; height: 2.8rem; font-size: 1.15rem; }
.stfilter { margin-top: .5rem; }
.stfilter input[type=search] { width: 100%; }
.stfilter .chips { margin-top: .6rem; }
.stbar { height: 5px; margin-top: .45rem; border-radius: 99px; background: var(--line); overflow: hidden; max-width: 14rem; }
.stbar i { display: block; height: 100%; border-radius: inherit; background: var(--primary); }
.stuname .plantag { margin-inline-start: .5rem; vertical-align: middle; }
.sthead { margin-top: .5rem; }
.stwho { display: flex; align-items: center; gap: 1rem; }
.stwho h2 { margin: 0 0 .2rem; font-size: 1.35rem; }
.stwho .plantag { vertical-align: middle; }
.stbtns { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .9rem; }
.stnums { display: grid; grid-template-columns: repeat(5, 1fr); gap: .4rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--line); }
.stnums .stunum { min-width: 0; }
.stsub { margin-top: 1rem; }
.stevt { display: flex; align-items: center; gap: .6rem; padding: .5rem 0; border-top: 1px solid var(--line); flex-wrap: wrap; }
.stevt:first-of-type { border-top: 0; }
.stline { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: .45rem 0; }
#stnote { width: 100%; }
@media (max-width: 520px) { .stnums { grid-template-columns: repeat(3, 1fr); row-gap: .8rem; } }

/* revision */
button.tile { font: inherit; cursor: pointer; text-align: inherit; }
.tile.sel { outline: 2px solid var(--primary); outline-offset: 2px; }
.rvbar { margin-top: 1rem; padding: .9rem 1rem; border: 1px solid var(--line); border-radius: 14px; background: var(--surface-2, rgba(0,0,0,.03)); }
.badge.rev { background: #e7eefc; color: #234a94; }
:root[data-theme="dark"] .badge.rev { background: rgba(120, 160, 240, .18); color: #bcd0ff; }
.lg.red b { background: var(--due-bd, #c8433a); border-color: var(--due-bd, #c8433a); }

/* Reserve the header height so the page does not jump while it loads. */
header#top { min-height: 3.9rem; }

.legalh { font-size: 1.7rem; margin: 0 0 .3rem; }
/* Very small phones: keep the whole header on screen (Arabic words are wider). */
@media (max-width: 400px) {
  header#top { gap: .3rem; padding-inline: .5rem; }
  .hdrtools { gap: .2rem; }
  .hdrtools .btn.small { padding: .38rem .6rem; font-size: .84rem; }
  .loginlink { font-size: .84rem; padding: .3rem .1rem; }
  #langbtn { padding: .32rem .5rem; font-size: .78rem; }
  .menutop { padding: .35rem .5rem; }
}

/* ---- family accounts ---- */
.whowrap { max-width: 640px; margin: 0 auto; }
.whogrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin: 1.4rem 0; }
.whocard { display: flex; flex-direction: column; align-items: center; gap: .5rem; padding: 1.3rem .8rem; cursor: pointer; text-align: center; font: inherit; color: inherit; border: 1px solid var(--line); transition: border-color .15s, transform .15s; }
.whocard:hover, .whocard:focus-visible { border-color: var(--gold); transform: translateY(-2px); }
.whocard:disabled { opacity: .6; cursor: default; transform: none; }
.whocard b { font-size: 1.1rem; }
.famlist { display: grid; margin: .6rem 0 1rem; }
.famrow { display: flex; align-items: center; gap: .7rem; padding: .6rem .1rem; border-bottom: 1px solid var(--line); }
.famrow:last-child { border-bottom: 0; }
.famadd label { display: block; font-weight: 600; margin-bottom: .3rem; }
.famadd .row { display: flex; gap: .6rem; }
.famadd input { flex: 1; min-width: 0; margin: 0; }
.famfor { display: flex; flex-wrap: wrap; gap: .4rem 1rem; justify-content: space-between; align-items: center; }
.plantag.fam { background: color-mix(in srgb, var(--green) 14%, var(--surface)); color: var(--green); }
.famrow .grow { min-width: 0; }
.famrow .badge, .famrow button { white-space: nowrap; flex: none; }
.instabtn { display: inline-flex; align-items: center; gap: .45rem; }
.instafoot { display: inline-flex; align-items: center; gap: .4rem; }
.instafoot .btnlogo { height: 1.1em; }
/* Instagram button: ring in Instagram's pink, like the WhatsApp one is ringed in green */
.instabtn, .instabtn:hover { background: #fff; border: 2px solid #dd2a7b; color: #6b1240; font-weight: 700; }
.instabtn:hover { background: #fff1f7; }
.instabtn .btnlogo { height: 1.35em; }
/* Email button: ring in the site's green, with a plain envelope (not a company logo) */
.emailbtn, .emailbtn:hover { background: #fff; border: 2px solid #0f4c3a; color: #0f4c3a; font-weight: 700; display: inline-flex; align-items: center; gap: .45rem; }
.emailbtn:hover { background: #eef6f2; }
.btnsvg { display: inline-flex; }
.btnsvg svg { width: 1.3em; height: 1.3em; }

/* New logo: rehal (Quran stand) with open book and eight-point star */
.logo .lbook { fill: var(--primary); stroke: none; }
.logo .ldot { fill: var(--gold); }
.logo .lstand { stroke: var(--gold); fill: none; }
#side .logo .lbook, .authside .logo .lbook { fill: #fff; }
#side .logo .lstand, #side .logo .ldot { stroke: var(--hero-gold); }
#side .logo .ldot { fill: var(--hero-gold); stroke: none; }
.authside .logo .lstand { stroke: #d9b45a; } .authside .logo .ldot { fill: #d9b45a; stroke: none; }

/* goals builder: insert position and inline ayah range */
.gbrange { flex-basis: 100%; display: flex; gap: .6rem; align-items: end; flex-wrap: wrap; padding: .4rem 0 .2rem; }
.gbrange[hidden] { display: none; }
.gbrange label { display: grid; gap: .2rem; font-size: .85rem; }
.gbrange input { width: 6rem; }
.gbpick label { align-self: center; }

.gbstep.joined { margin-inline-start: 1.6rem; border-top-style: dashed; }
.gbstep.joined .gbn { background: var(--gold-soft, #f6ecc8); }

/* ---- stages: designed cards in the builder, and a livelier path page ---- */
.gbgoal { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; position: relative; overflow: hidden; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
.gbgoal::before { content: ""; position: absolute; inset-block: 0; inset-inline-start: 0; width: 5px; background: linear-gradient(180deg, var(--gold), var(--primary)); }
.gbgoal:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(15,76,58,.12); border-color: var(--gold); }
.gbbadge { flex: none; width: 3.6rem; height: 3.6rem; border-radius: 18px; display: grid; place-content: center; text-align: center; line-height: 1; color: #fff; background: linear-gradient(145deg, var(--primary), #14664d); box-shadow: inset 0 0 0 2px rgba(224,184,90,.55); }
.gbbadge small { font-size: .62rem; opacity: .85; font-weight: 600; letter-spacing: .02em; }
.gbbadge b { font-size: 1.45rem; margin-top: .1rem; color: var(--hero-gold, #e0b85a); }
.gbname { font-size: 1.1rem; display: block; }
.gbchip { display: inline-flex; align-items: center; gap: .35rem; margin-top: .3rem; padding: .15rem .65rem; border-radius: 999px; background: var(--gold-soft, #f6ecc8); color: var(--gold-ink, #6b5410); font-size: .82rem; font-weight: 600; }
.gbchip svg { width: 15px; height: 15px; }
.gbgoal .gbbtns button { transition: transform .15s ease, background-color .2s ease; }
.gbgoal .gbbtns button:not(:disabled):hover { transform: translateY(-1px); }
.tgoal .gnum { transition: background-color .3s ease, color .3s ease; }
.tgoal.complete .gnum { background: var(--green, #1f8a5c); color: #fff; }
.tgoal.current .gnum { background: var(--primary); color: var(--hero-gold, #e0b85a); box-shadow: inset 0 0 0 2px rgba(224,184,90,.6); }
.tgoal.complete { border-color: rgba(31,138,92,.35); }
@media (prefers-reduced-motion: no-preference) {
  @keyframes stagein { from { opacity: 0; transform: translateY(16px) scale(.98); } to { opacity: 1; transform: none; } }
  @keyframes badgepop { 0% { transform: scale(.7) rotate(-8deg); } 60% { transform: scale(1.08) rotate(2deg); } 100% { transform: none; } }
  @keyframes ringpulse { 0%, 100% { box-shadow: inset 0 0 0 2px rgba(224,184,90,.6), 0 0 0 0 rgba(224,184,90,.5); } 50% { box-shadow: inset 0 0 0 2px rgba(224,184,90,.6), 0 0 0 9px rgba(224,184,90,0); } }
  .gbgoal { animation: stagein .55s calc(var(--i, 0) * 70ms) cubic-bezier(.2,.7,.2,1) both; }
  .gbgoal .gbbadge { animation: badgepop .6s calc(var(--i, 0) * 70ms + .15s) cubic-bezier(.2,.8,.3,1.2) both; }
  .tgoal.current .gnum { animation: ringpulse 2.6s ease-in-out infinite; }
  .tgoal { animation: stagein .5s both; }
}

/* the "Who is practicing?" screen stands alone: no sidebar, bottom tabs or menu button */
body.onwho #side, body.onwho .tabbar, body.onwho .menubtn, body.onwho .backdrop { display: none !important; }
body.onwho.hastab .content { padding-bottom: 0; }
.whobrand { display: grid; place-items: center; margin: 1.2rem 0 .4rem; }
.whobrand .logo { width: 64px; height: 64px; }
.whoout { background: transparent; border: 0; color: var(--muted); font: inherit; text-decoration: underline; cursor: pointer; padding: .5rem 1rem; }
.whoout:hover { color: var(--ink); }
@media (prefers-reduced-motion: no-preference) { .whowrap .whocard { animation: stagein .5s both; } .whowrap .whocard:nth-child(2) { animation-delay: .08s; } .whowrap .whocard:nth-child(3) { animation-delay: .16s; } .whowrap .whocard:nth-child(4) { animation-delay: .24s; } .whobrand .logo { animation: badgepop .6s both; } }
