/* The birthday card: sits right after the wish; click it and the cover opens like a real card. */
(() => {
  const C = window.CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const letter = $("#bLetter");
  if (!letter) return;
  const sec = document.createElement("section");
  sec.className = "b-sec b-card"; sec.id = "bCard"; sec.setAttribute("aria-label", "জন্মদিনের কার্ড");
  sec.innerHTML = `
    <h2 class="torn torn-title rv">আপনার জন্য একটা কার্ড</h2>
    <p class="b-hint rv" id="cardHint">কার্ডটা খুলতে ক্লিক করুন</p>
    <button type="button" class="bc rv" id="bdayCard" aria-label="কার্ডটা খুলুন">
      <span class="bc-inside">
        <span class="bc-in-wish">শুভ জন্মদিন</span>
        <span class="bc-in-name">${C.callName}</span>
        <span class="bc-in-line">Wishing you a day as wonderful as you are</span>
        <span class="bc-in-sign">${C.signature}</span>
      </span>
      <span class="bc-cover"><span class="bc-front"><img src="assets/img/bday-card.jpg?v=20261203b" alt="Happy Birthday কার্ড, তিনটা সূর্যমুখী"></span><span class="bc-back"></span></span>
    </button>`;
  letter.parentNode.insertBefore(sec, letter);
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 }) : null;
  sec.querySelectorAll(".rv").forEach((el) => io ? io.observe(el) : el.classList.add("in"));
  const card = $("#bdayCard");
  card.addEventListener("click", () => {
    const open = !card.classList.contains("open");
    card.classList.toggle("open", open);
    card.setAttribute("aria-label", open ? "কার্ডটা বন্ধ করুন" : "কার্ডটা খুলুন");
    $("#cardHint").textContent = open ? "" : "কার্ডটা খুলতে ক্লিক করুন";
    if (window.SFX) { SFX.paper(); if (open) SFX.sparkle(); }
  });
})();
