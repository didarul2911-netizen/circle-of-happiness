/* 2003 → 2026: the years run round a ring like a clock, a comet lights one bead per year,
   the year in the middle counts up, and at 2026 it turns into "২৩তম জন্মদিন". */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const hero = $("#bHero");
  if (!hero) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BN = "০১২৩৪৫৬৭৮৯";
  const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
  const Y0 = 2003, Y1 = 2026, N = Y1 - Y0;              // 23 steps, 24 beads
  const R = 118, NS = "http://www.w3.org/2000/svg";
  const beads = Array.from({ length: N + 1 }, (_, i) => {
    const a = -Math.PI / 2 + (i / (N + 1)) * Math.PI * 2;
    return { x: Math.cos(a) * R, y: Math.sin(a) * R, a, y: Math.sin(a) * R, yr: Y0 + i };
  });
  const sec = document.createElement("section");
  sec.className = "b-sec b-years"; sec.id = "bYears"; sec.setAttribute("aria-label", "২০০৩ থেকে ২০২৬");
  sec.innerHTML = `
    <div class="yr-stage" id="yrStage">
      <svg class="yr-svg" viewBox="-160 -160 320 320" aria-hidden="true">
        <defs>
          <radialGradient id="yrGlow"><stop offset="0" stop-color="#FFE7A3" stop-opacity=".9"/><stop offset="1" stop-color="#FFE7A3" stop-opacity="0"/></radialGradient>
          <linearGradient id="yrArc" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#F2B01E"/><stop offset=".5" stop-color="#D9578C"/><stop offset="1" stop-color="#7A5CFF"/></linearGradient>
        </defs>
        <circle class="yr-track" r="${R}"/>
        <circle class="yr-arc" id="yrArcC" r="${R}" stroke="url(#yrArc)" pathLength="1"/>
        <g id="yrBeads">${beads.map((b, i) => `<g class="yr-b" data-i="${i}" transform="translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})"><circle r="4.2"/>${(i % 4 === 0 && i < N - 1) ? `<text y="${b.y > 0 ? 17 : -10}" text-anchor="middle">${bn(b.yr)}</text>` : i === N ? `<text x="-14" y="-12" text-anchor="end" class="yr-last">${bn(b.yr)}</text>` : ""}</g>`).join("")}</g>
        <g id="yrComet"><circle r="16" fill="url(#yrGlow)"/><circle r="5" class="yr-head"/></g>
        <g class="yr-rays" id="yrRays">${Array.from({ length: 24 }, (_, i) => `<line x1="0" y1="-140" x2="0" y2="-152" transform="rotate(${i * 15})"/>`).join("")}</g>
      </svg>
      <div class="yr-center">
        <p class="yr-label" id="yrLabel">যাত্রা শুরু</p>
        <p class="yr-num" id="yrNum">${bn(Y0)}</p>
        <p class="yr-final" id="yrFinal"><b>২৩</b><span>তম জন্মদিন</span></p>
      </div>
    </div>
    <div class="yr-strip"><div class="yr-strip-in" id="yrStrip">${Array.from({ length: N + 1 }, (_, i) => `<span>${bn(Y0 + i)}</span>`).join("")}</div></div>
    <p class="b-hint yr-hint" id="yrHint"></p>`;
  hero.parentNode.insertBefore(sec, hero.nextSibling);

  const comet = $("#yrComet"), num = $("#yrNum"), label = $("#yrLabel"), arc = $("#yrArcC"), strip = $("#yrStrip"), stage = $("#yrStage");
  const bEls = [...sec.querySelectorAll(".yr-b")], chips = [...strip.children];
  let raf = 0, played = false;
  const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function setStep(f) {                          // f: 0..N, fractional
    const i = Math.floor(f), a = -Math.PI / 2 + (f / (N + 1)) * Math.PI * 2;
    comet.setAttribute("transform", `translate(${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)})`);
    arc.style.strokeDashoffset = String(1 - f / (N + 1));
    bEls.forEach((b, k) => b.classList.toggle("on", k <= i));
    chips.forEach((c, k) => c.classList.toggle("on", k === i));
    const cw = chips[0].offsetWidth || 67; strip.style.transform = `translateX(${strip.parentElement.clientWidth / 2 - (i + .5) * cw}px)`;
    const yr = Y0 + i;
    if (num.textContent !== bn(yr)) {
      num.textContent = bn(yr); num.classList.remove("tick"); void num.offsetWidth; num.classList.add("tick");
      if (window.SFX && i > 0) SFX.key("key");
    }
    label.textContent = i === 0 ? "জন্ম" : `${bn(i)} বছর`;
  }
  function play() {
    cancelAnimationFrame(raf);
    stage.classList.remove("done"); $("#yrHint").textContent = "";
    if (calm) { setStep(N); return finish(); }
    const D = 5600, t0 = performance.now();
    const loop = (now) => {
      const t = Math.min(1, (now - t0) / D);
      setStep(ease(t) * N);
      if (t < 1) raf = requestAnimationFrame(loop); else finish();
    };
    raf = requestAnimationFrame(loop);
  }
  function finish() {
    setStep(N);
    stage.classList.add("done");
    $("#yrHint").textContent = "আবার দেখতে ক্লিক করুন";
    if (window.SFX) { SFX.chime(); SFX.sparkle(); }
  }
  setStep(0);
  stage.addEventListener("click", play);
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && !played) { played = true; setTimeout(play, 350); }
  }), { threshold: 0.55 }) : null;
  if (io) io.observe(stage); else play();
})();
