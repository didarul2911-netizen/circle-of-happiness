/* Birthday extras: the newspaper (near the end of the birthday page) and the four things its
   highlighted stories open: a search page, a billboard, a cinema screen and a magazine. */
(() => {
  const C = window.CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const img = (n) => `assets/img/${n}.jpg`;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const chunks = (w) => w.match(/[ঀ-৿](?:[া-ৌৗঁ-ঃ্][ঀ-৿]?)*|./g) || [w];
  const NAME = C.callName;             // মোবাশ্বিরা
  const HEAD = `আজ ${NAME}র জন্মদিন`;

  /* ---------------- newspaper ---------------- */
  // the rising sun that sits between the two words of the masthead
  const sun = `<svg class="pa-sun" viewBox="-50 -50 100 60" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<path d="M-3 -27 L0 -44 L3 -27 Z" fill="#E8412C" transform="rotate(${-80 + i * 20})"/>`).join("")}<path d="M-22 0 A22 22 0 0 1 22 0 Z" fill="#E8412C"/></svg>`;
  const stories = [
    { xp: "google", pic: "glasses-chin", text: "গুগলে সার্চ করলেও দেখা যাচ্ছে, " + HEAD },
    { xp: "tv", pic: "m40-smile", text: "টেলিভিশনের খবরেও আজ একটাই খবর" },
    { xp: "billboard", pic: "b-pink-garden", text: "দেশের রাস্তায় রাস্তায় বিলবোর্ডে জন্মদিনের শুভেচ্ছা" },
    { xp: "cinema", pic: "b-kashful-smile", text: "সিনেমা হলের পর্দা খুলতেই ভেসে উঠছে শুভ জন্মদিন" },
    { xp: "stadium", pic: "m24-smile", text: `স্টেডিয়ামের বড় পর্দায় ${NAME} ১০` },
    { xp: "fireworks", pic: "snap-black-floral", text: "হাতিরঝিলের আকাশে আতশবাজি" },
    { xp: "magazine", pic: "blue-jhumka", text: "জন্মদিন উপলক্ষে বেরিয়েছে বিশেষ ম্যাগাজিন" },
    { xp: "notif", pic: "b-snap-pink", text: "রাত ১২টা থেকে ফোনে আসছে জন্মদিনের নোটিফিকেশন" }
  ];
  const sec = document.createElement("section");
  sec.className = "b-sec b-news"; sec.id = "bNews"; sec.setAttribute("aria-label", "আজকের পত্রিকা");
  sec.innerHTML = `
    <h2 class="torn torn-title rv">আজকের পত্রিকা</h2>
    <p class="b-hint rv">হাইলাইট করা খবরে ক্লিক করুন</p>
    <article class="np rv">
      <div class="np-top"><span>রবিবার, ৬ ডিসেম্বর ২০২৬</span><span>ঢাকা সংস্করণ</span></div>
      <div class="np-mast pa-logo" role="img" aria-label="প্রথম আলো"><span class="pa-w">প্রথম</span>${sun}<span class="pa-w">আলো</span></div>
      <div class="np-sub"><span>২১ অগ্রহায়ণ ১৪৩৩</span><span>বিশেষ সংখ্যা</span><span>মূল্য: একটা হাসি</span></div>
      <div class="np-rule"></div>
      <h3 class="np-head">${HEAD}</h3>
      <figure class="np-photo"><img src="${img(C.heroPhoto)}" alt="" loading="lazy"></figure>
      <div class="np-grid">${stories.map((s) => `
        <button type="button" class="np-hl" data-xp="${s.xp}">
          <img src="${img(s.pic)}" alt="" loading="lazy">
          <span class="np-hl-t"><mark>${s.text}</mark><small>দেখুন ›</small></span>
        </button>`).join("")}
      </div>
    </article>`;
  const end = $("#bEnd");
  end.parentNode.insertBefore(sec, end);
  // the page's own reveal-on-scroll: mark these visible when they scroll in
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 }) : null;
  $$(".rv", sec).forEach((el) => io ? io.observe(el) : el.classList.add("in"));

  /* ---------------- the full-screen viewer ---------------- */
  const xp = document.createElement("div");
  xp.className = "xp"; xp.hidden = true;
  xp.setAttribute("role", "dialog"); xp.setAttribute("aria-modal", "true");
  xp.innerHTML = `<div class="xp-stage" id="xpStage"></div><button type="button" class="xp-close" aria-label="বন্ধ করুন">✕</button>`;
  document.body.appendChild(xp);
  xp.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="xpHeart" clipPathUnits="objectBoundingBox"><path d="M .5 .93 C .2 .72, 0 .54, 0 .3 C 0 .12, .14 0, .3 0 C .4 0, .47 .06, .5 .15 C .53 .06, .6 0, .7 0 C .86 0, 1 .12, 1 .3 C 1 .54, .8 .72, .5 .93 Z"/></clipPath></svg>`);
  const stage = $("#xpStage");
  let timers = [], raf = 0;
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const S = window.SFX || new Proxy({}, { get: () => () => {} });   // silent stand-in if sound is unavailable
  const sfx = (fn) => { try { fn(S); } catch (e) {} };
  const LABEL = { google: "সার্চ", tv: "টেলিভিশন", billboard: "বিলবোর্ড", cinema: "সিনেমা হল", stadium: "স্টেডিয়াম", fireworks: "আতশবাজি", magazine: "ম্যাগাজিন", notif: "নোটিফিকেশন" };
  const DUCK = { google: 0.3, tv: 0, billboard: 0.2, cinema: 0, stadium: 0, fireworks: 0.4, magazine: 0.6, notif: 0.35 };
  function clearAll() {
    timers.forEach(clearTimeout); timers = [];
    cancelAnimationFrame(raf); raf = 0;
    sfx((s) => s.stopScene());
  }
  function open(kind) {
    clearAll();
    stage.className = "xp-stage xp-" + kind;
    xp.setAttribute("aria-label", LABEL[kind]);
    xp.hidden = false; document.body.classList.add("xp-on");
    sfx((s) => { s.ctx(); s.music.duck(true, DUCK[kind]); });
    ({ google, tv, billboard, cinema, stadium, fireworks, magazine, notif })[kind]();
    $(".xp-close", xp).focus({ preventScroll: true });
  }
  function close() {
    clearAll();
    xp.hidden = true; stage.innerHTML = ""; document.body.classList.remove("xp-on");
    sfx((s) => s.music.duck(false));
  }
  $(".xp-close", xp).addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !xp.hidden) close(); });
  sec.addEventListener("click", (e) => { const b = e.target.closest("[data-xp]"); if (b) open(b.dataset.xp); });

  /* ---------------- 1. search page with live typing ---------------- */
  const GCOL = ["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"];
  const logo = (cls) => `<span class="${cls}">${chunks(NAME).map((c, i) => `<span style="color:${GCOL[i % GCOL.length]}">${c}</span>`).join("")}</span>`;
  const key = (kind) => sfx((x) => x.key(kind));
  function google() {
    stage.innerHTML = `
      <div class="gs-home" id="gsHome">
        ${logo("gs-logo")}
        <div class="gs-box"><svg viewBox="0 0 24 24" class="gs-ic"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="#9AA0A6" stroke-width="2"/><path d="M15.5 15.5 L21 21" stroke="#9AA0A6" stroke-width="2" stroke-linecap="round"/></svg><span class="gs-q" id="gsQ"></span><span class="gs-caret"></span></div>
        <ul class="gs-sug" id="gsSug" hidden></ul>
        <div class="gs-btns"><button type="button" class="gs-btn" id="gsGo" disabled>সার্চ করুন</button><button type="button" class="gs-btn" tabindex="-1">আজকের দিনটা দেখি</button></div>
        <p class="gs-hint" id="gsHint"></p>
      </div>
      <div class="gs-res" id="gsRes" hidden></div>`;
    const q = $("#gsQ"), sug = $("#gsSug"), go = $("#gsGo");
    const parts = chunks(HEAD);
    let i = 0;
    const type = () => {
      if (i >= parts.length) {
        go.disabled = false; go.classList.add("ready");
        $("#gsHint").textContent = "সার্চ করতে ক্লিক করুন";
        return;
      }
      const ch = parts[i++];
      q.textContent += ch;
      key(ch === " " ? "space" : "key");
      if (i > 3) {
        sug.hidden = false;
        const typed = q.textContent;
        sug.innerHTML = [HEAD, `${NAME}র জন্মদিন কবে`, `${NAME}র জন্মদিনের শুভেচ্ছা`].map((s) => `<li>${s.startsWith(typed) ? `<span>${typed}</span><b>${s.slice(typed.length)}</b>` : s}</li>`).join("");
      }
      later(type, ch === " " ? 260 : 120 + (i * 37) % 140);
    };
    later(type, calm ? 50 : 900);
    go.addEventListener("click", () => { key("enter"); results(); });
  }
  function results() {
    $("#gsHome").hidden = true;
    const r = $("#gsRes"); r.hidden = false;
    const pics = ["hero-pink-wall", "b-kashful-smile", "blue-jhumka", "b-deck-smile", "glasses-chin", "m38-swing"];
    r.innerHTML = `
      <header class="gr-head">${logo("gr-logo")}<div class="gr-box">${HEAD}</div></header>
      <nav class="gr-tabs"><span class="on">সব</span><span>ছবি</span><span>খবর</span><span>ভিডিও</span></nav>
      <p class="gr-count">প্রায় ২৬৬টি ফলাফল (০.০৬ সেকেন্ড)</p>
      <div class="gr-card">
        <div class="gr-balloons" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <img src="${img(C.heroPhoto)}" alt="">
        <p class="gr-big">${HEAD}</p>
        <p class="gr-sub">রবিবার, ৬ ডিসেম্বর</p>
      </div>
      <div class="gr-imgs">${pics.map((p) => `<img src="${img(p)}" alt="" loading="lazy">`).join("")}</div>
      <article class="gr-item"><p class="gr-site">প্রথম আলো</p><h4>${HEAD}</h4><p>শহরজুড়ে উৎসবের আমেজ।</p></article>
      <article class="gr-item"><p class="gr-site">My Favourite Notification</p><h4>শুভ জন্মদিন, ${NAME}</h4><p>Life is so beautiful with you..</p></article>`;
    r.scrollTop = 0;
    sfx((x) => { x.chime(); x.sparkle(); for (let k = 0; k < 6; k++) setTimeout(() => x.pop(), 200 + k * 160); });
    if (!calm) confetti(r);
  }
  function confetti(host) {
    const cols = ["#4285F4", "#EA4335", "#FBBC05", "#34A853", "#D9578C"];
    for (let i = 0; i < 60; i++) {
      const s = document.createElement("i");
      s.className = "xp-conf";
      s.style.left = (i * 37) % 100 + "%";
      s.style.background = cols[i % cols.length];
      s.style.animationDelay = (i % 12) * 0.08 + "s";
      s.style.animationDuration = 2.2 + (i % 5) * 0.4 + "s";
      host.appendChild(s);
      later(() => s.remove(), 5000);
    }
  }

  /* ---------------- 2. billboard on the road ---------------- */
  function billboard() {
    const bld = Array.from({ length: 14 }, (_, i) => {
      const w = 40 + (i * 23) % 50, h = 90 + (i * 61) % 170, x = i * 62 - 20;
      const win = Array.from({ length: Math.floor(h / 22) * 2 }, (_, k) => (k * 7 + i) % 3 ? "" : `<rect x="${x + 8 + (k % 2) * (w / 2 - 4)}" y="${400 - h + 10 + Math.floor(k / 2) * 22}" width="8" height="10" fill="#FFD98A" opacity=".8"/>`).join("");
      return `<rect x="${x}" y="${400 - h}" width="${w}" height="${h}" fill="#1B2036"/>${win}`;
    }).join("");
    stage.innerHTML = `
      <div class="bb-scene">
        <div class="bb-sky"></div>
        <svg class="bb-city" viewBox="0 0 860 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${bld}</svg>
        <div class="bb-board">
          <div class="bb-lamps"><i></i><i></i><i></i></div>
          <div class="bb-face">
            <img src="${img("b-pink-garden")}" alt="">
            <div class="bb-txt"><p class="bb-wish">শুভ জন্মদিন</p><p class="bb-name">${NAME}</p><p class="bb-date">৬ ডিসেম্বর</p></div>
          </div>
          <div class="bb-poles"><i></i><i></i></div>
        </div>
        <div class="bb-road"><div class="bb-lane"></div></div>
        <div class="bb-cars"><i class="c1"></i><i class="c2"></i><i class="c3"></i></div>
        <div class="bb-lights"><i></i><i></i></div>
      </div>`;
    sfx((x) => x.traffic());
    later(() => { stage.classList.add("lit"); sfx((x) => x.buzz(1.2)); }, calm ? 0 : 900);
  }

  /* ---------------- 3. cinema: curtains open, the screen fills ---------------- */
  function cinema() {
    const shots = ["b-kashful-smile", "hero-pink-wall", "m38-swing"];
    stage.innerHTML = `
      <div class="cn-hall">
        <div class="cn-screen">
          <div class="cn-count" id="cnCount"><span>৩</span></div>
          ${shots.map((s, k) => `<img class="cn-shot s${k}" src="${img(s)}" alt="">`).join("")}
          <div class="cn-title"><p>শুভ জন্মদিন</p><p class="cn-name">${NAME}</p></div>
          <div class="cn-grain"></div>
        </div>
        <div class="cn-valance"></div>
        <div class="cn-curtain l"></div><div class="cn-curtain r"></div>
        <div class="cn-beam"></div>
        <div class="cn-seats">${Array.from({ length: 2 }, (_, r) => `<div class="row r${r}">${"<i></i>".repeat(9 + r)}</div>`).join("")}</div>
      </div>`;
    const cnt = $("#cnCount span");
    let hum = null;
    sfx((x) => { hum = x.murmur(0.08); });
    later(() => { stage.classList.add("open"); sfx((x) => x.curtain(3.4)); }, calm ? 0 : 1400);
    if (calm) { stage.classList.add("play"); return; }
    later(() => { if (hum) hum(); sfx((x) => { x.projector(); x.beep(880); }); stage.classList.add("count"); }, 4400);
    later(() => { cnt.textContent = "২"; sfx((x) => x.beep(880)); }, 5400);
    later(() => { cnt.textContent = "১"; sfx((x) => x.beep(880)); }, 6400);
    later(() => { stage.classList.remove("count"); stage.classList.add("play"); sfx((x) => { x.beep(1320); x.score(); }); }, 7400);
    later(() => sfx((x) => x.applause(4, 0.8)), 16500);
  }

  /* ---------------- 4. magazine (flip the pages) ---------------- */
  function magazine() {
    const pages = [
      `<div class="mg-cover"><img src="${img(C.heroPhoto)}" alt=""><p class="mg-mast">BIRTHDAY</p><p class="mg-issue">MAGAZINE · DECEMBER 2026</p>
        <p class="mg-line l1">The<br><b>Birthday</b><br>Edition</p><p class="mg-line l2">৬.১২</p>
        <p class="mg-name">MOBASHSHERA</p><p class="mg-tag">My Favourite Notification</p></div>`,
      `<div class="mg-who"><p class="mg-h">Who's that<br><i>girl?</i></p><img class="w-main" src="${img("b-pink-garden")}" alt="">
        <figure class="w-s1"><img src="${img("b-snap-pink")}" alt=""></figure><figure class="w-s2"><img src="${img("glasses-chin")}" alt=""></figure>
        <span class="mg-stk s1">♥</span><span class="mg-stk s2">✦</span><p class="w-note">সুচিস্মিতা</p></div>`,
      `<div class="mg-play" style="--bg:url(${img("blue-jhumka")})"><div class="p-art"><img src="${img("blue-jhumka")}" alt=""></div>
        <p class="p-now">NOW PLAYING</p><p class="p-song">Tujhe Dekha To</p><p class="p-by">My Circle of Happiness</p>
        <div class="p-bar"><i></i></div><div class="p-ctl"><span>⏮</span><b>⏸</b><span>⏭</span></div></div>`,
      `<div class="mg-moments"><p class="m-h">OUR MOMENTS</p><p class="m-s">· our memories ·</p>
        <div class="m-heart"><img src="${img("m38-swing")}" alt=""></div>
        <div class="m-col"><img src="${img("m15-pensive")}" alt=""><img src="${img("m40-smile")}" alt=""><img src="${img("m24-smile")}" alt=""></div></div>`,
      `<div class="mg-d2 mg-dress"><p class="d2-h">জন্মদিনের সাজ</p><p class="d2-s">লাল জামা, গোলাপি ওড়না</p>
        <div class="d2-ph"><img class="a" src="${img("d-window")}" alt=""><img class="b" src="${img("d-back")}" alt=""><img class="c" src="${img("d-peek")}" alt=""></div>
        <span class="mg-stk s3">♥</span></div>`,
      `<div class="mg-d2"><p class="d2-h">২ ডিসেম্বর</p><p class="d2-s">জন্মদিনের আগের জন্মদিন</p>
        <div class="d2-ph"><img class="a" src="${img("m51-smile")}" alt=""><img class="b" src="${img("m51-laugh")}" alt=""><img class="c" src="${img("m51-sit2")}" alt=""></div>
        <span class="mg-stk s3">♥</span></div>`,
      `<div class="mg-grid"><p class="g-h">সাদা শাড়ি, কাশফুল</p>
        <div class="g-ph">${["b-kashful-smile", "b-deck-smile", "b-door", "m38-kash2", "m38-side", "m38-garden"].map((p, k) => `<img src="${img(p)}" alt="" style="--r:${[-4, 3, -2, 4, -3, 2][k]}deg">`).join("")}</div>
        <span class="mg-stk s3">♥</span><span class="mg-stk s4">♥</span></div>`,
      `<div class="mg-end"><p class="e-h">Happy<br>Birthday</p><img src="${img("b-pensive")}" alt=""><p class="e-w">শুভ জন্মদিন, ${NAME}</p><p class="e-s">${C.signature}</p></div>`
    ];
    stage.innerHTML = `
      <div class="mg-book" id="mgBook">${pages.map((p, k) => `<section class="mg-pg" style="z-index:${pages.length - k}">${p}</section>`).join("")}</div>
      <div class="mg-nav"><button type="button" id="mgPrev" aria-label="আগের পাতা">‹</button><span id="mgNo"></span><button type="button" id="mgNext" aria-label="পরের পাতা">›</button></div>
      <p class="mg-hint">পাতা উল্টাতে ক্লিক বা সোয়াইপ করুন</p>`;
    const pgs = $$(".mg-pg", stage);
    let at = 0;
    const show = () => {
      pgs.forEach((p, k) => { p.classList.toggle("past", k < at); p.classList.toggle("cur", k === at); });
      $("#mgNo").textContent = `${at + 1} / ${pgs.length}`;
      $("#mgPrev").disabled = at === 0; $("#mgNext").disabled = at === pgs.length - 1;
    };
    const go = (d) => { const n = Math.max(0, Math.min(pgs.length - 1, at + d)); if (n !== at) { at = n; show(); sfx((x) => x.flip()); } };
    $("#mgNext").addEventListener("click", () => go(1));
    $("#mgPrev").addEventListener("click", () => go(-1));
    const book = $("#mgBook");
    let swiped = false;
    book.addEventListener("click", (e) => { if (swiped) { swiped = false; return; } const r = book.getBoundingClientRect(); go(e.clientX - r.left < r.width * 0.35 ? -1 : 1); });
    let sx = null;
    book.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    book.addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) { swiped = true; setTimeout(() => { swiped = false; }, 400); go(dx < 0 ? 1 : -1); } });
    xp.onkeydown = (e) => { if (stage.classList.contains("xp-magazine")) { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); } };
    show();
  }

  /* ---------------- 5. television news ---------------- */
  const anchorSvg = `<svg class="tv-anchor" viewBox="0 0 200 240" aria-hidden="true">
      <path d="M56 74 C 46 26, 154 26, 144 74 L 152 160 C 128 172, 72 172, 48 160 Z" fill="#24160F"/>
      <rect x="91" y="100" width="18" height="26" rx="6" fill="#C99872"/>
      <path d="M26 240 C 28 168, 60 128, 100 124 C 140 128, 172 168, 174 240 Z" fill="#7A2238"/>
      <path d="M84 125 L100 166 L116 125 Q100 132 84 125 Z" fill="#F4EEE6"/>
      <path d="M84 125 L72 136 L92 200 L100 166 Z M116 125 L128 136 L108 200 L100 166 Z" fill="#5E1A2C"/>
      <circle cx="122" cy="150" r="3.2" fill="#222"/>
      <ellipse cx="100" cy="78" rx="27" ry="33" fill="#E0B18A"/>
      <ellipse cx="73.5" cy="82" rx="4" ry="7" fill="#D7A57E"/><ellipse cx="126.5" cy="82" rx="4" ry="7" fill="#D7A57E"/>
      <circle cx="73" cy="92" r="2.6" fill="#E3B54A"/><circle cx="127" cy="92" r="2.6" fill="#E3B54A"/>
      <path d="M72 74 C 68 40, 94 34, 106 40 C 124 42, 134 56, 129 78 C 122 60, 110 52, 98 50 C 88 58, 80 66, 72 74 Z" fill="#24160F"/>
      <path d="M84 70 Q90 66 96 69 M104 69 Q110 66 116 70" stroke="#3A2318" stroke-width="2" fill="none" stroke-linecap="round"/>
      <g class="tv-eyes"><ellipse cx="90" cy="78" rx="3" ry="3.5" fill="#24160F"/><ellipse cx="110" cy="78" rx="3" ry="3.5" fill="#24160F"/></g>
      <path d="M100 82 Q97 90 101 91" stroke="#B88762" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <ellipse class="tv-mouth" cx="100" cy="98" rx="7" ry="2.4" fill="#A9444F"/>
    </svg>`;
  function tv() {
    const lines = [
      "সবাইকে শুভেচ্ছা। এখন দেখছেন বিশেষ সংবাদ।",
      `আজ ৬ ডিসেম্বর, ${NAME}র জন্মদিন।`,
      "দিনটা উপলক্ষে শহরজুড়ে বইছে খুশির হাওয়া।",
      `আমাদের পক্ষ থেকে জানাই, শুভ জন্মদিন, ${NAME}।`
    ];
    const pics = [C.heroPhoto, "d-dupatta", "m52-smile", "m51-smile", "d-neck", "m51-laugh", "b-kashful-smile"];
    const tick = ["আজ " + NAME + "র জন্মদিন", "শহরজুড়ে উৎসবের আমেজ", "সারাদিন রোদ ঝলমলে, মন ভালো থাকার সম্ভাবনা শতভাগ", "সন্ধ্যায় কেক কাটা হবে"].join("  ●  ");
    stage.innerHTML = `
      <div class="tv-scene">
        <div class="tv-studio"><div class="tv-ring"></div><div class="tv-floor"></div></div>
        <div class="tv-brand"><b>সংবাদ</b><span>৬১২</span></div>
        <div class="tv-live"><i></i>সরাসরি</div>
        <div class="tv-wall">${pics.map((p, k) => `<img class="${k ? "" : "on"}" src="${img(p)}" alt="">`).join("")}<span class="tv-wall-tag">৬ ডিসেম্বর</span></div>
        ${anchorSvg}
        <video class="tv-real" id="tvReal" playsinline preload="auto" src="assets/video/news.mp4?v=20261205b"></video>
        <button type="button" class="tv-play" id="tvPlay" hidden aria-label="খবরটা চালান">▶</button>
        <div class="tv-desk"><span>সংবাদ ৬১২</span></div>
        <p class="tv-sub" id="tvSub"></p>
        <div class="tv-lower"><span class="tv-tag">ব্রেকিং নিউজ</span><p class="tv-head">${HEAD}</p></div>
        <div class="tv-ticker"><span class="tv-tk-l">শিরোনাম</span><div class="tv-tk"><p>${tick}  ●  ${tick}  ●  </p></div></div>
        <div class="tv-static"></div>
      </div>`;
    sfx((x) => x.tvOn());
    later(() => { stage.classList.add("on"); sfx((x) => x.newsJingle()); }, calm ? 0 : 700);
    later(() => stage.classList.add("breaking"), calm ? 0 : 1300);
    const sub = $("#tvSub"), mouth = stage;
    let k = 0;
    const next = () => {
      if (k >= lines.length) { sub.classList.remove("show"); mouth.classList.remove("talk"); return wall(); }
      const text = lines[k++];
      sub.textContent = text; sub.classList.add("show");
      const done = () => { mouth.classList.remove("talk"); later(next, 450); };
      const spoke = window.SFX && SFX.say(text, () => mouth.classList.add("talk"), done);
      if (!spoke) { mouth.classList.add("talk"); later(done, 600 + chunks(text).length * 85); }
    };
    let w = 0;
    const wall = () => {
      const ims = $$(".tv-wall img", stage);
      later(function cycle() { ims[w].classList.remove("on"); w = (w + 1) % ims.length; ims[w].classList.add("on"); later(cycle, 2600); }, 1200);
    };
    // a real presenter video, when assets/video/news.mp4 exists; otherwise the drawn presenter reads
    const real = $("#tvReal"), playBtn = $("#tvPlay");
    let hasReal = false;
    real.addEventListener("loadeddata", () => { hasReal = true; stage.classList.add("real"); }, { once: true });
    real.addEventListener("error", () => real.remove(), { once: true });
    const startReal = () => { playBtn.hidden = true; real.play().catch(() => { playBtn.hidden = false; }); };
    playBtn.addEventListener("click", startReal);
    real.addEventListener("ended", () => { sub.classList.remove("show"); wall(); });
    // subtitles for the presenter's lines
    const SUBS = [[0, "সবাইকে শুভেচ্ছা।"], [2.15, "এখন দেখছেন বিশেষ সংবাদ।"], [4.88, `আজ ৬ ডিসেম্বর, ${NAME}র জন্মদিন।`], [8.22, "দিনটা উপলক্ষে শহরজুড়ে বইছে খুশির হাওয়া।"], [11.92, `আমাদের পক্ষ থেকে জানাই, শুভ জন্মদিন, ${NAME}।`]];
    real.addEventListener("timeupdate", () => {
      const cur = SUBS.filter(([t]) => real.currentTime >= t).pop();
      if (cur && sub.textContent !== cur[1]) { sub.textContent = cur[1]; sub.classList.add("show"); }
    });
    later(() => (hasReal ? startReal() : next()), calm ? 100 : 4300);
  }

  /* ---------------- 6. stadium big screen ---------------- */
  const jersey = `<svg class="st-jersey" viewBox="0 0 200 220" aria-hidden="true">
      <defs><pattern id="stStripe" width="44" height="10" patternUnits="userSpaceOnUse"><rect width="22" height="10" fill="#75AADB"/><rect x="22" width="22" height="10" fill="#FFFFFF"/></pattern></defs>
      <path d="M62 12 L86 4 Q100 18 114 4 L138 12 L190 42 L172 84 L150 74 L150 214 L50 214 L50 74 L28 84 L10 42 Z" fill="url(#stStripe)" stroke="#20304A" stroke-width="2"/>
      <path d="M86 4 Q100 18 114 4" fill="none" stroke="#20304A" stroke-width="5"/>
      <text x="100" y="74" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="13.5" fill="#1B2A4A" letter-spacing="1">MOBASHSHERA</text>
      <text x="100" y="178" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="96" fill="#1B2A4A">10</text>
    </svg>`;
  function stadium() {
    stage.innerHTML = `
      <div class="st-scene">
        <div class="st-sky"></div>
        <div class="st-tower l"><i></i></div><div class="st-tower r"><i></i></div>
        <div class="st-screen">
          <div class="st-in">
            <div class="st-card on"><img src="${img("m52-smile")}" alt=""><p class="st-cap">শুভ জন্মদিন</p></div>
            <div class="st-card">${jersey}</div>
            <div class="st-card st-text"><p>শুভ জন্মদিন</p><p class="st-big">${NAME}</p><p class="st-dt">৬ ডিসেম্বর</p></div>
          </div>
          <div class="st-board"><span>MOBASHSHERA</span><b>10</b></div>
        </div>
        <div class="st-stands"><div class="st-crowd"></div><div class="st-wave"></div></div>
        <div class="st-pitch"><i></i></div>
        <div class="st-flash">${"<i></i>".repeat(16)}</div>
        <p class="st-chant" id="stChant">মো-বা-শ্বি-রা!</p>
      </div>`;
    $$(".st-flash i", stage).forEach((f, i) => { f.style.left = (i * 41) % 100 + "%"; f.style.top = 50 + (i * 23) % 26 + "%"; f.style.animationDelay = (i * 0.37) % 3 + "s"; });
    sfx((x) => { x.crowd(0.22); x.cheer(); });
    later(() => sfx((x) => x.airhorn()), 1500);
    const cards = $$(".st-card", stage);
    let c = 0;
    later(function cycle() {
      cards[c].classList.remove("on"); c = (c + 1) % cards.length; cards[c].classList.add("on");
      if (c === 1) sfx((x) => x.cheer());
      later(cycle, 3200);
    }, 3200);
  }

  /* ---------------- 7. fireworks over Hatirjheel ---------------- */
  function fireworks() {
    const bld = Array.from({ length: 22 }, (_, i) => {
      const w = 26 + (i * 17) % 34, h = 30 + (i * 53) % 110, x = i * 40 - 10;
      const win = Array.from({ length: Math.floor(h / 16) }, (_, k) => (k + i) % 3 ? `<rect x="${x + 6}" y="${200 - h + 8 + k * 16}" width="${w - 12}" height="3" fill="#FFD98A" opacity=".55"/>` : "").join("");
      return `<rect x="${x}" y="${200 - h}" width="${w}" height="${h}" fill="#0B1024"/>${win}`;
    }).join("");
    stage.innerHTML = `
      <div class="fw-scene">
        <canvas class="fw-cv" id="fwCv"></canvas>
        <svg class="fw-city" viewBox="0 0 860 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${bld}
          <path d="M0 196 C 200 150, 420 150, 600 180 S 820 196, 860 190 L 860 200 L 0 200 Z" fill="#0E1530"/>
          <path d="M0 196 C 200 150, 420 150, 600 180 S 820 196, 860 190" fill="none" stroke="#7FA7FF" stroke-width="1.5" opacity=".6"/>
        </svg>
        <p class="fw-hint">আকাশে ক্লিক করুন</p>
      </div>`;
    const cv = $("#fwCv"), g = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W = 0, H = 0, WL = 0;
    const size = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); WL = H * 0.74; };
    size();
    const parts = [], rockets = [];
    const HUES = [45, 330, 200, 120, 280, 15];
    function launch(x, ty, opt = {}) {
      rockets.push({ x, y: WL, vx: opt.shape ? 0 : (Math.random() - 0.5) * 0.6, vy: -Math.sqrt(2 * 0.06 * (WL - ty)), hue: opt.hue ?? HUES[Math.floor(Math.random() * HUES.length)], shape: opt.shape });
      sfx((s) => s.whistle(0.9, (x / W) * 1.6 - 0.8));
    }
    function explode(r) {
      sfx((s) => s.boom(0, (r.x / W) * 1.6 - 0.8));
      if (r.shape) return formShape(r);
      const n = 90;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2, sp = 1.6 + Math.random() * 2.4;
        parts.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: 0.008 + Math.random() * 0.008, hue: r.hue + Math.random() * 20, size: 1.6 });
      }
    }
    // text or a heart made of sparks
    function points(shape) {
      const o = document.createElement("canvas"), w = Math.round(Math.min(W * 0.86, 520)), h = 160;
      o.width = w; o.height = h;
      const c = o.getContext("2d");
      c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle";
      if (shape === "heart") {
        const pts = [];
        for (let t = 0; t < Math.PI * 2; t += 0.05) pts.push([16 * Math.pow(Math.sin(t), 3) * 4.2, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 4.2]);
        return pts;
      }
      let fs = 90;
      c.font = `800 ${fs}px "Noto Sans Bengali", sans-serif`;
      while (c.measureText(shape).width > w - 20 && fs > 30) { fs -= 4; c.font = `800 ${fs}px "Noto Sans Bengali", sans-serif`; }
      c.fillText(shape, w / 2, h / 2);
      const d = c.getImageData(0, 0, w, h).data, pts = [], st = 4;
      for (let y = 0; y < h; y += st) for (let x = 0; x < w; x += st) if (d[(y * w + x) * 4 + 3] > 128) pts.push([x - w / 2, y - h / 2]);
      return pts;
    }
    function formShape(r) {
      points(r.shape).forEach(([px, py]) => {
        parts.push({ x: r.x, y: r.y, tx: r.x + px, ty: r.y + py, form: 0, life: 1, decay: 0, hold: 200, hue: r.hue, size: 1.7 });
      });
    }
    const show = [["শুভ জন্মদিন", 330], [NAME, 45], ["heart", 345]];
    let si = 0;
    function bigShow() {
      const [shape, hue] = show[si % show.length]; si++;
      launch(W / 2, H * 0.3, { shape, hue });
      later(bigShow, 6500);
    }
    function randomShot() {
      launch(W * (0.15 + Math.random() * 0.7), H * (0.12 + Math.random() * 0.3));
      later(randomShot, 650 + Math.random() * 900);
    }
    cv.addEventListener("click", (e) => { const b = cv.getBoundingClientRect(); const y = e.clientY - b.top; launch(e.clientX - b.left, Math.min(y, WL - 80)); });
    function frame() {
      if (!cv.isConnected) return;
      g.globalCompositeOperation = "destination-out";
      g.fillStyle = "rgba(0,0,0,.22)"; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = "lighter";
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx; r.y += r.vy; r.vy += 0.06;
        g.fillStyle = `hsl(${r.hue} 100% 75%)`; g.beginPath(); g.arc(r.x, r.y, 2, 0, 7); g.fill();
        if (r.vy >= 0) { rockets.splice(i, 1); explode(r); }
      }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        if (p.tx !== undefined) {
          if (p.form < 1) { p.form = Math.min(1, p.form + 0.025); const e = 1 - Math.pow(1 - p.form, 3); p.x += (p.tx - p.x) * e * 0.25; p.y += (p.ty - p.y) * e * 0.25; }
          else if (p.hold > 0) p.hold--;
          else { p.tx = undefined; p.vx = (Math.random() - 0.5) * 0.6; p.vy = 0.2; p.decay = 0.012; }
        } else { p.x += p.vx; p.y += p.vy; p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.035; }
        p.life -= p.decay;
        if (p.life <= 0 || p.y > WL) { parts.splice(i, 1); continue; }
        const tw = p.tx !== undefined && p.form >= 1 ? 0.6 + Math.random() * 0.4 : 1;
        g.fillStyle = `hsla(${p.hue} 100% ${62 + 20 * p.life}% / ${p.life * tw})`;
        g.beginPath(); g.arc(p.x, p.y, p.size, 0, 7); g.fill();
        // reflection in the water
        const ry = WL + (WL - p.y) * 0.35;
        if (ry < H && p.tx === undefined) { g.fillStyle = `hsla(${p.hue} 100% 70% / ${p.life * 0.18})`; g.fillRect(p.x - 1, ry, 2, 1.2); }
      }
      raf = requestAnimationFrame(frame);
    }
    const go = () => { size(); frame(); randomShot(); later(bigShow, calm ? 200 : 2600); };
    if (document.fonts && document.fonts.load) document.fonts.load('800 60px "Noto Sans Bengali"', "শুভ").then(go, go); else go();
  }

  /* ---------------- 8. phone notifications at midnight ---------------- */
  function notif() {
    const items = [
      ["ক্যালেন্ডার", "#E8412C", "📅", "আজ " + NAME + "র জন্মদিন"],
      ["আবহাওয়া", "#3B82F6", "☀", "আজ সারাদিন রোদ ঝলমলে, মন ভালো থাকার সম্ভাবনা শতভাগ"],
      ["রিমাইন্ডার", "#F59E0B", "⏰", "আজ সারাদিন একটু বেশি হাসতে হবে"],
      ["বার্তা", "#22C55E", "✉", "শুভ জন্মদিন! শুভ জন্মদিন! শুভ জন্মদিন!"]
    ];
    stage.innerHTML = `
      <div class="nt-phone" style="--bg:url(${img("d-dupatta")})">
        <div class="nt-status"><span>১২:০০</span></div>
        <p class="nt-lock">🔒</p>
        <p class="nt-date">রবিবার, ৬ ডিসেম্বর</p>
        <p class="nt-time">১২:০০</p>
        <div class="nt-list" id="ntList"></div>
        <div class="nt-bottom"><span>◉</span><span>◎</span></div>
      </div>`;
    const list = $("#ntList");
    const add = (html, cls = "") => {
      const n = document.createElement("div");
      n.className = "nt-card " + cls; n.innerHTML = html;
      list.prepend(n);
      requestAnimationFrame(() => n.classList.add("in"));
      if (navigator.vibrate) { try { navigator.vibrate(40); } catch (e) {} }
    };
    items.forEach(([app, col, ic, text], k) => later(() => {
      sfx((x) => x.ping());
      add(`<span class="nt-app" style="background:${col}">${ic}</span><div><p class="nt-h"><b>${app}</b><span>এখন</span></p><p class="nt-t">${text}</p></div>`);
    }, (calm ? 100 : 1200) + k * 1500));
    later(() => {
      sfx((x) => { x.chime(); x.sparkle(); });
      add(`<img class="nt-av" src="${img(C.heroPhoto)}" alt=""><div><p class="nt-h"><b>My Favourite Notification</b><span>এখন</span></p><p class="nt-t">শুভ জন্মদিন, ${NAME} ♡</p></div>`, "fav");
      if (!calm) confetti($(".nt-phone", stage));
    }, (calm ? 200 : 1200) + items.length * 1500 + 600);
  }

})();
