/* =========================================================
   HifzReview — calm, modern, green and gold. Light + dark.
   Gold is used for hairlines and markers, never as a fill.
   ========================================================= */
:root {
  --fresh-bg: #d6efe2; --fresh-bd: #3e9b73; --fresh-ink: #0d4636;
  --aging-bg: #f6ecc9; --aging-bd: #d4aa3f; --aging-ink: #6b4d0a;
  --due-bg: #f8dcc0; --due-bd: #d98a3b; --due-ink: #7a3f08;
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
  --due-bg: #43260f; --due-bd: #e0924a; --due-ink: #f6c79a;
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
.foot h4 { margin: 0 0 .6rem; font-family: var(--font-ui); font-size: .95rem; color: var(--ink); }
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
.tcard h3 { margin: 0 0 .3rem; font-size: 1.2rem; } .tcard p { margin: 0; color: var(--muted); }
.goldcard { border: 2px solid var(--gold); background: var(--gold-soft); }
.ptag.static { position: static; display: inline-block; margin-bottom: .4rem; }
.legend3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: .7rem; margin-top: .9rem; }
.lg { display: flex; gap: .6rem; align-items: flex-start; padding: .6rem .7rem; border-radius: 14px; background: var(--surface-2); }
.lg b { flex: none; width: 1.4rem; height: 1.4rem; border-radius: 50%; margin-top: .15rem; border: 2px solid var(--line); }
.lg.green b { background: var(--fresh-bd); border-color: var(--fresh-bd); } .lg.yellow b { background: #e4b93c; border-color: #e4b93c; } .lg.white b { background: #fff; }
.lg span { display: flex; flex-direction: column; font-size: .92rem; color: var(--muted); } .lg strong { color: var(--ink); }
.goodtitle { text-align: center; margin: 2.2rem 0 1rem; }
.goodgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 1rem; }
.goodcard .ico { margin-bottom: .6rem; } .goodcard h3 { margin: 0 0 .3rem; font-size: 1.05rem; } .goodcard p { margin: 0; color: var(--muted); font-size: .95rem; }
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
