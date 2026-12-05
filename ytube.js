/* A video page that looks like a video site, right after the newspaper: the "আজ জন্মদিন তোমার" birthday video. */
(() => {
  const C = window.CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const end = $("#bEnd");
  if (!end) return;
  const CREDITS = [
    ["Robert Barsa/IAU OAE", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Warm_Winter_Night_Over_Spi%C5%A1_Region_(ann22042u).jpg"],
    ["Lance Vanlewen", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:White_Cumulus_Clouds_against_Blue_Sky_with_Sun_Shining.jpg"],
    ["USFWS Pacific Southwest Region", "Public domain", "https://commons.wikimedia.org/wiki/File:Full_moon_(52673285864).jpg"],
    ["Jennifer Petrie", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Fiery_Red_Sunset_Sky_in_October_at_Birnieknowes_-_geograph.org.uk_-_8163817.jpg"],
    ["NASA (Apollo 17)", "Public domain", "https://commons.wikimedia.org/wiki/File:The_Blue_Marble_4463x4163_(signpost_crop).jpg"],
    ["John-Mark Kuznietsov", "CC0", "https://commons.wikimedia.org/wiki/File:Colorful_tulip_bouquets_(Unsplash).jpg"],
    ["Florian Pépellin", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Rouge-gorge_chantant_pr%C3%A8s_de_Chamb%C3%A9ry_(printemps_2021).JPG"],
    ["Danial Esmaeilian", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Golden_time._Suset._Sunrise_08.jpg"],
    ["Mathias Krumbholz", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Stars_01_(MK).jpg"],
    ["Jebulon", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Bouquet_de_roses_roses.jpg"],
    ["Dietmar Rabich", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Umland,_Sonnenaufgang_--_2012_--_8069.jpg"],
    ["Vyacheslav Argenberg", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Anjuna_Beach,_Goa,_India,_New_Year%27s_Eve,_Fireworks_in_the_sky,_Night_party.jpg"]
  ];
  const sec = document.createElement("section");
  sec.className = "b-sec b-yt"; sec.id = "bVideo"; sec.setAttribute("aria-label", "ভিডিও");
  sec.innerHTML = `
    <h2 class="torn torn-title rv">কিছু ভিডিও</h2>
    <p class="b-hint rv">প্লে করতে ক্লিক করুন</p>
    <article class="yt rv">
      <div class="yt-top"><span class="yt-logo"><i></i>ভিডিও</span><span class="yt-search">আজ জন্মদিন তোমার</span></div>
      <div class="yt-player" id="ytPlayer">
        <video id="ytVideo" preload="metadata" playsinline poster="assets/video/birthday-wish.jpg?v=20261129b">
          <source src="assets/video/birthday-wish.mp4?v=20261129b" type="video/mp4">
        </video>
        <button type="button" class="yt-big" id="ytBig" aria-label="ভিডিওটা চালান"><svg viewBox="0 0 68 48" aria-hidden="true"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.3.3 34 .3 34 .3s-21.3 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 12.9.1 24 .1 24s0 11.1 1.4 16.3a8.5 8.5 0 0 0 6 6C12.7 47.7 34 47.7 34 47.7s21.3 0 26.5-1.4a8.5 8.5 0 0 0 6-6c1.4-5.2 1.4-16.3 1.4-16.3s0-11.1-1.4-16.3z" fill="#FF0033"/><path d="M27 34V14l18 10z" fill="#fff"/></svg></button>
        <span class="yt-dur" id="ytDur">১:০০</span>
      </div>
      <div class="yt-info">
        <h3 class="yt-title">Happy Birthday ${C.callName} | আজ জন্মদিন তোমার</h3>
        <p class="yt-meta">৬ ডিসেম্বর ২০২৬ · শুধু একজনের জন্য</p>
        <div class="yt-chan">
          <img src="assets/img/${C.heroPhoto}.jpg" alt="">
          <div><b>My Circle of Happiness</b><span>১ জন সাবস্ক্রাইবার</span></div>
          <button type="button" class="yt-sub" id="ytSub">সাবস্ক্রাইব</button>
        </div>
        <div class="yt-acts">
          <button type="button" class="yt-like" id="ytLike" aria-pressed="false">👍 <span>ভালো লেগেছে</span></button>
          <button type="button" class="yt-act" id="ytShare">↗ শেয়ার</button>
        </div>
        <details class="yt-desc">
          <summary>বিবরণ</summary>
          <p>গান: আজ জন্মদিন তোমার (শাফিন আহমেদ)। ছবিগুলো ${C.callName}র।</p>
          <p class="yt-cred">প্রকৃতির ছবি, Wikimedia Commons থেকে: ${CREDITS.map(([a, l, u]) => `<a href="${u}" target="_blank" rel="noopener">${a}</a> (${l})`).join(", ")}</p>
        </details>
        <div class="yt-next"><h4>পরবর্তী ভিডিও</h4>
          <button type="button" class="yt-item" data-v="1"><span class="yt-th"><img src="assets/video/meet51.jpg?v=20261202a" alt=""><span>০:৪৫</span></span>
            <span class="yt-it"><b>২ ডিসেম্বর · জন্মদিনের আগের জন্মদিন</b><small>আমাদের ৫১তম দেখা</small></span></button>
          <button type="button" class="yt-item" data-v="2"><span class="yt-th"><img src="assets/video/dress.jpg?v=20261205i" alt=""><span>০:৪২</span></span>
            <span class="yt-it"><b>Birthday Dress</b><small>৩ ডিসেম্বর ২০২৬</small></span></button>
          <button type="button" class="yt-item" data-v="3"><span class="yt-th"><img src="assets/video/meet53.jpg?v=20261205i" alt=""><span>০:৪৭</span></span>
            <span class="yt-it"><b>জন্মদিনের কেক কাটা</b><small>৫ ডিসেম্বর ২০২৬</small></span></button>
          <button type="button" class="yt-item" data-v="4"><span class="yt-th"><img src="assets/video/rickshaw.jpg?v=20261205i" alt=""><span>০:৩২</span></span>
            <span class="yt-it"><b>রিকশায় সন্ধ্যা</b><small>৫ ডিসেম্বর ২০২৬</small></span></button>
          <button type="button" class="yt-item" data-v="0"><span class="yt-th"><img src="assets/video/birthday-wish.jpg?v=20261129b" alt=""><span>১:০০</span></span>
            <span class="yt-it"><b>Happy Birthday ${C.callName} | আজ জন্মদিন তোমার</b><small>৬ ডিসেম্বর ২০২৬</small></span></button>
        </div>
      </div>
    </article>`;
  const news = $("#bNews");
  end.parentNode.insertBefore(sec, news ? news.nextSibling : end);
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 }) : null;
  sec.querySelectorAll(".rv").forEach((el) => io ? io.observe(el) : el.classList.add("in"));

  const gifts = document.createElement("section");
  gifts.className = "b-sec b-gifts"; gifts.id = "bGifts"; gifts.setAttribute("aria-label", "উপহার");
  gifts.innerHTML = `
    <h2 class="torn torn-title rv">জন্মদিনে সামান্য উপহার</h2>
    <p class="b-hint rv">ছবিতে ক্লিক করুন</p>
    <div class="gf-grid">
      <figure class="gf-vid rv"><span class="tape"></span><video muted loop autoplay playsinline preload="metadata" poster="assets/video/gifts.jpg?v=20261205i" src="assets/video/gifts.mp4?v=20261205i"></video></figure>
      <figure class="gf-vid rv"><span class="tape"></span><video muted loop autoplay playsinline preload="metadata" poster="assets/video/ring.jpg?v=20261205i" src="assets/video/ring.mp4?v=20261205i"></video></figure>
      <button type="button" class="gf-ph rv" data-lb="gifts" data-k="0" aria-label="ছবি বড় করে দেখুন"><span class="tape"></span><img src="assets/img/m51-gifts1.jpg" alt="" loading="lazy"></button>
      <button type="button" class="gf-ph rv" data-lb="gifts" data-k="1" aria-label="ছবি বড় করে দেখুন"><span class="tape"></span><img src="assets/img/m51-gifts2.jpg" alt="" loading="lazy"></button>
      <button type="button" class="gf-ph rv" data-lb="gifts" data-k="2" aria-label="ছবি বড় করে দেখুন"><span class="tape"></span><img src="assets/img/m53-gifts.jpg" alt="" loading="lazy"></button>
      <button type="button" class="gf-ph rv" data-lb="gifts" data-k="3" aria-label="ছবি বড় করে দেখুন"><span class="tape"></span><img src="assets/img/m53-cakebox.jpg" alt="" loading="lazy"></button>
    </div>`;
  end.parentNode.insertBefore(gifts, end);
  if (window.LB_GROUPS) window.LB_GROUPS.gifts = ["m51-gifts1", "m51-gifts2", "m53-gifts", "m53-cakebox"];
  const talk = document.createElement("section");
  talk.className = "b-sec b-talk"; talk.id = "bTalk"; talk.setAttribute("aria-label", "২ ডিসেম্বর");
  talk.innerHTML = `
    <h2 class="torn torn-title rv">জন্মদিনের শুভেচ্ছা</h2>
    <p class="b-hint rv">প্লে করতে ক্লিক করুন</p>
    <div class="talk-row">
      <figure class="talk-card rv"><span class="tape"></span>
        <video playsinline preload="metadata" poster="assets/video/m51-wish.jpg?v=20261205i" src="assets/video/m51-wish.mp4?v=20261205i"></video>
        <button type="button" class="talk-play" aria-label="ভিডিওটা চালান">▶</button>
      </figure>
      <figure class="talk-card rv"><span class="tape"></span>
        <video playsinline preload="metadata" poster="assets/video/m52-wish.jpg?v=20261205i" src="assets/video/m52-wish.mp4?v=20261205i"></video>
        <button type="button" class="talk-play" aria-label="ভিডিওটা চালান">▶</button>
      </figure>
    </div>`;
  end.parentNode.insertBefore(talk, end);
  talk.querySelectorAll(".rv").forEach((el) => io ? io.observe(el) : el.classList.add("in"));
  gifts.querySelectorAll(".rv").forEach((el) => io ? io.observe(el) : el.classList.add("in"));
  talk.querySelectorAll(".talk-card").forEach((card) => {
    const tv = card.querySelector("video"), tp = card.querySelector(".talk-play");
    tp.addEventListener("click", () => { talk.querySelectorAll("video").forEach((o) => o !== tv && o.pause()); tp.hidden = true; tv.controls = true; tv.play().catch(() => {}); });
    tv.addEventListener("play", () => { if (window.SFX) SFX.music.duck(true, 0); });
    tv.addEventListener("pause", () => { if (window.SFX) SFX.music.duck(false); });
    tv.addEventListener("ended", () => { if (window.SFX) SFX.music.duck(false); });
  });

  const v = $("#ytVideo"), big = $("#ytBig"), S = window.SFX;
  const play = () => { v.controls = true; big.hidden = true; $("#ytDur").hidden = true; v.play().catch(() => {}); };
  big.addEventListener("click", play);
  const VIDS = [
    { src: "assets/video/birthday-wish.mp4?v=20261129b", poster: "assets/video/birthday-wish.jpg?v=20261129b", title: `Happy Birthday ${C.callName} | আজ জন্মদিন তোমার`, meta: "৬ ডিসেম্বর ২০২৬ · শুধু একজনের জন্য", dur: "১:০০" },
    { src: "assets/video/meet51.mp4?v=20261202a", poster: "assets/video/meet51.jpg?v=20261202a", title: "২ ডিসেম্বর · জন্মদিনের আগের জন্মদিন", meta: "আমাদের ৫১তম দেখা · ২ ডিসেম্বর ২০২৬", dur: "০:৪৫" },
    { src: "assets/video/dress.mp4?v=20261205i", poster: "assets/video/dress.jpg?v=20261205i", title: "Birthday Dress", meta: "৩ ডিসেম্বর ২০২৬", dur: "০:৪২" },
    { src: "assets/video/meet53.mp4?v=20261205i", poster: "assets/video/meet53.jpg?v=20261205i", title: "জন্মদিনের কেক কাটা", meta: "৫ ডিসেম্বর ২০২৬", dur: "০:৪৭" },
    { src: "assets/video/rickshaw.mp4?v=20261205i", poster: "assets/video/rickshaw.jpg?v=20261205i", title: "রিকশায় সন্ধ্যা", meta: "৫ ডিসেম্বর ২০২৬", dur: "০:৩২" }
  ];
  const items = sec.querySelectorAll(".yt-item");
  const mark = (k) => items.forEach((b) => { b.classList.toggle("on", +b.dataset.v === k); b.hidden = +b.dataset.v === k; });
  mark(0);
  items.forEach((b) => b.addEventListener("click", () => {
    const k = +b.dataset.v, d = VIDS[k];
    v.pause(); v.poster = d.poster; v.src = d.src;
    sec.querySelector(".yt-title").textContent = d.title;
    sec.querySelector(".yt-meta").textContent = d.meta;
    $("#ytDur").textContent = d.dur;
    mark(k);
    $("#ytPlayer").scrollIntoView({ behavior: "smooth", block: "center" });
    play();
  }));
  v.addEventListener("play", () => { if (S) S.music.duck(true, 0); });
  const resume = () => { if (S) S.music.duck(false); };
  v.addEventListener("pause", resume);
  v.addEventListener("ended", resume);
  $("#ytSub").addEventListener("click", function () { this.classList.toggle("on"); this.textContent = this.classList.contains("on") ? "সাবস্ক্রাইব করা হয়েছে" : "সাবস্ক্রাইব"; });
  $("#ytLike").addEventListener("click", function () { const on = this.getAttribute("aria-pressed") !== "true"; this.setAttribute("aria-pressed", String(on)); });
  $("#ytShare").addEventListener("click", () => { if (navigator.share) navigator.share({ title: "শুভ জন্মদিন", url: location.href.split("#")[0] }).catch(() => {}); });
})();
