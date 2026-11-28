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
    <h2 class="torn torn-title rv">একটা ভিডিও</h2>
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
      </div>
    </article>`;
  const news = $("#bNews");
  end.parentNode.insertBefore(sec, news ? news.nextSibling : end);
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 }) : null;
  sec.querySelectorAll(".rv").forEach((el) => io ? io.observe(el) : el.classList.add("in"));

  const v = $("#ytVideo"), big = $("#ytBig"), S = window.SFX;
  const play = () => { v.controls = true; big.hidden = true; $("#ytDur").hidden = true; v.play().catch(() => {}); };
  big.addEventListener("click", play);
  v.addEventListener("play", () => { if (S) S.music.duck(true, 0); });
  const resume = () => { if (S) S.music.duck(false); };
  v.addEventListener("pause", resume);
  v.addEventListener("ended", resume);
  $("#ytSub").addEventListener("click", function () { this.classList.toggle("on"); this.textContent = this.classList.contains("on") ? "সাবস্ক্রাইব করা হয়েছে" : "সাবস্ক্রাইব"; });
  $("#ytLike").addEventListener("click", function () { const on = this.getAttribute("aria-pressed") !== "true"; this.setAttribute("aria-pressed", String(on)); });
  $("#ytShare").addEventListener("click", () => { if (navigator.share) navigator.share({ title: "শুভ জন্মদিন", url: location.href.split("#")[0] }).catch(() => {}); });
})();
