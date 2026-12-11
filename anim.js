/* Interlinkz Variant 10 animation layer.
   Desktop only. Content is fully visible without this file.
   Frame sequence: the centred IZ mark in the hero assembles piece by piece.
   Every ScrollTrigger tween sets immediateRender: false, so nothing is
   pre-hidden: each element sits fully visible in its final state until
   its animation moment arrives, then plays and settles. */
(function () {
  if (!window.matchMedia("(min-width: 1024px)").matches) return;
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  /* D10 frame sequence: IZ mark assembly */
  document.querySelectorAll(".seq-iz").forEach(function (svg) {
    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(svg.querySelectorAll(".iz-i"), { y: -26, opacity: 0, duration: 0.55, stagger: 0.14 })
      .from(svg.querySelectorAll(".iz-zt"), { x: -30, opacity: 0, duration: 0.5 }, "-=0.2")
      .from(svg.querySelectorAll(".iz-zd"), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.5 }, "-=0.15")
      .from(svg.querySelectorAll(".iz-zb"), { x: 30, opacity: 0, duration: 0.5 }, "-=0.2");
  });

  /* Services Z ribbon: the ink centre line draws on scroll */
  document.querySelectorAll(".z-ribbon .rib-line").forEach(function (p) {
    var len = p.getTotalLength();
    gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len },
      { strokeDashoffset: 0, duration: 1.5, ease: "power2.out", immediateRender: false,
        scrollTrigger: { trigger: p.closest(".cards-rel") || p, start: "top 78%" } });
  });

  /* Gentle rise for marked blocks */
  gsap.utils.toArray("[data-rise]").forEach(function (el) {
    gsap.from(el, { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", immediateRender: false,
      scrollTrigger: { trigger: el, start: "top 88%" } });
  });

  /* Joined groups light up in sequence */
  gsap.utils.toArray("[data-joins]").forEach(function (el) {
    gsap.from(el.children, { opacity: 0, y: 14, duration: 0.5, stagger: 0.12, ease: "power2.out", immediateRender: false,
      scrollTrigger: { trigger: el, start: "top 86%" } });
  });

  /* Nodes pop in, then a soft travelling pulse */
  gsap.utils.toArray("[data-nodes]").forEach(function (g) {
    var nodes = g.querySelectorAll(".pnode");
    if (!nodes.length) return;
    gsap.from(nodes, { scale: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.1, ease: "back.out(2)", immediateRender: false,
      scrollTrigger: { trigger: g, start: "top 86%" } });
    gsap.to(nodes, { opacity: 0.35, duration: 0.55, stagger: { each: 0.4, repeat: -1, yoyo: true }, delay: 1.2 });
  });
})();

// Reviews slider (homepage). Track is scrollable without JS; buttons and
// dots are added only when this runs.
(function () {
  var track = document.querySelector(".rev-track");
  if (!track) return;
  var sec = track.closest(".reviews-sec");
  if (sec) sec.classList.add("js-rev");
  var cards = track.querySelectorAll(".rev-card");
  var dotsBox = document.querySelector(".rev-dots");
  var dots = [];
  function step() {
    if (!cards.length) return track.clientWidth;
    var gap = parseFloat(getComputedStyle(track).gap) || 22;
    return cards[0].offsetWidth + gap;
  }
  function syncDots() {
    var i = Math.round(track.scrollLeft / step());
    dots.forEach(function (d, j) { d.classList.toggle("on", j === i); });
  }
  if (dotsBox) {
    cards.forEach(function (_, i) {
      var d = document.createElement("button");
      d.type = "button"; d.className = "rev-dot";
      d.setAttribute("aria-label", "Go to review " + (i + 1));
      d.addEventListener("click", function () { track.scrollTo({ left: i * step(), behavior: "smooth" }); });
      dotsBox.appendChild(d); dots.push(d);
    });
    track.addEventListener("scroll", function () { requestAnimationFrame(syncDots); }, { passive: true });
    syncDots();
  }
  var prev = document.querySelector(".rev-prev"), next = document.querySelector(".rev-next");
  if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
  if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
})();

// Stacked-sections scroll effect (homepage, desktop and tablet only).
// Each major section pins while the next slides up over it; the covered
// section scales down slightly and dims. Phone widths keep normal flow.
// Without GSAP or JS the page is a normal, fully visible page.
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  var mm = gsap.matchMedia();
  mm.add("(min-width: 761px)", function () {
    var panels = gsap.utils.toArray(".stack-panel");
    if (panels.length < 2) return;
    document.documentElement.classList.add("stack-on");
    panels.forEach(function (panel, i) {
      panel.style.zIndex = i + 1;
      var dim = document.createElement("div");
      dim.className = "stack-dim";
      panel.appendChild(dim);
      var next = panels[i + 1] || document.querySelector(".site-footer");
      if (!next) return;
      ScrollTrigger.create({
        trigger: panel,
        start: function () { return panel.offsetHeight > window.innerHeight ? "bottom bottom" : "top top"; },
        endTrigger: next,
        end: "top top",
        pin: true,
        pinSpacing: false,
        anticipatePin: 1
      });
      gsap.fromTo(panel, { scale: 1, borderRadius: "0px" }, {
        scale: 0.94, borderRadius: "18px", ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true }
      });
      gsap.to(dim, {
        opacity: 0.38, ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true }
      });
    });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
    return function () { document.documentElement.classList.remove("stack-on"); };
  });
})();
