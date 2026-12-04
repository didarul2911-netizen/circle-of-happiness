/* The birthday card: sits right after the wish. Click it and the cover folds up like a real card:
   the inside of the cover carries the message, the page below says Happy Birthday to You. */
(() => {
  const C = window.CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const letter = $("#bLetter");
  if (!letter) return;
  const sun = (cls) => `<svg class="${cls}" viewBox="-50 -50 100 100" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<ellipse cx="0" cy="-30" rx="7" ry="16" fill="${i % 2 ? "#E9A10C" : "#F5BE24"}" transform="rotate(${i * 22.5})"/>`).join("")}<circle r="19" fill="#5A3516"/><circle r="15" fill="#6E4320"/></svg>`;
  const sec = document.createElement("section");
  sec.className = "b-sec b-card"; sec.id = "bCard"; sec.setAttribute("aria-label", "জন্মদিনের কার্ড");
  sec.innerHTML = `
    <h2 class="torn torn-title rv">আপনার জন্য একটা কার্ড</h2>
    <p class="b-hint rv" id="cardHint">কার্ডটা খুলতে ক্লিক করুন</p>
    <div class="bc-wrap rv" id="bcWrap">
      <button type="button" class="bc" id="bdayCard" aria-label="কার্ডটা খুলুন">
        <span class="bc-inside">
          <span class="hb">
            ${sun("hb-sun s1")}${sun("hb-sun s2")}${sun("hb-sun s3")}
            <span class="hb-happy">Happy</span>
            <span class="hb-birth">BIRTHDAY</span>
            <span class="hb-to"><i></i>to<i></i></span>
            <span class="hb-you">You</span>
            <span class="hb-date">06 · 12</span>
          </span>
        </span>
        <span class="bc-cover">
          <span class="bc-front"><img src="assets/img/bday-card.jpg?v=20261203b" alt="Happy Birthday কার্ড, তিনটা সূর্যমুখী"></span>
          <span class="bc-back">
            <span class="bc-msg">
              <span class="m-dear">Dear ${C.callName},</span>
              <span class="m-p">জন্মদিনের অনেক অনেক শুভেচ্ছা।</span>
              <span class="m-p">আপনার অনাগত দিনগুলো হয়ে উঠুক ভালো লাগা এবং ভালবাসায় পরিপূর্ণ</span>
              <span class="m-p">স্বর্গীয় সুখের স্পর্শে আপনার মুখের হাসি থাকুক সবসময় অটুট, অমলিন</span>
            </span>
          </span>
        </span>
      </button>
    </div>`;
  letter.parentNode.insertBefore(sec, letter);
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 }) : null;
  sec.querySelectorAll(".rv").forEach((el) => io ? io.observe(el) : el.classList.add("in"));
  const card = $("#bdayCard"), wrap = $("#bcWrap");
  card.addEventListener("click", () => {
    const open = !card.classList.contains("open");
    card.classList.toggle("open", open); wrap.classList.toggle("open", open);
    card.setAttribute("aria-label", open ? "কার্ডটা বন্ধ করুন" : "কার্ডটা খুলুন");
    $("#cardHint").textContent = open ? "" : "কার্ডটা খুলতে ক্লিক করুন";
    if (window.SFX) { SFX.paper(); if (open) SFX.sparkle(); }
  });
})();
