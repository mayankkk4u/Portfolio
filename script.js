gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Smooth scroll synced with ScrollTrigger
if (!reduce && window.Lenis) {
  const lenis = new Lenis({ lerp: 0.09 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach(a =>
    a.addEventListener("click", e => {
      e.preventDefault();
      lenis.scrollTo(a.getAttribute("href"), { offset: 0 });
    }));
}

// Scroll progress bar
gsap.to("#bar", { scaleX: 1, ease: "none",
  scrollTrigger: { scrub: 0.3, start: 0, end: "max" } });

if (!reduce) {
  // Hero: one orchestrated entrance
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.from(".tag-a", { yPercent: 120, rotate: -12, duration: 1 })
    .from(".tag-b", { yPercent: 120, rotate: 10, duration: 1 }, "-=.8")
    .from(".big span", { yPercent: 100, duration: 1.2 }, "-=.7")
    .from(".tagline", { y: 30, opacity: 0, duration: .8 }, "-=.5")
    .from(".meta, .year", { opacity: 0, y: 16, stagger: .1, duration: .7 }, "-=.6");

  // Hero parallax on scroll
  gsap.to(".big span", { yPercent: -25, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".tag-a", { xPercent: -30, rotate: -8, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".tag-b", { xPercent: 30, rotate: 6, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Statement band slides in
  gsap.from(".statement", { clipPath: "inset(0 100% 0 0)", duration: 1.2, ease: "power3.out",
    scrollTrigger: { trigger: ".statement", start: "top 85%" } });

  // Skills rows draw in
  gsap.from(".skill-list li", { opacity: 0, y: 40, stagger: .08, duration: .8, ease: "power3.out",
    scrollTrigger: { trigger: ".skill-list", start: "top 80%" } });

  // Work: pinned horizontal scroll (desktop only)
  ScrollTrigger.matchMedia({
    "(min-width: 801px)": () => {
      const track = document.querySelector(".track");
      const dist = () => track.scrollWidth - window.innerWidth + window.innerWidth * 0.04;
      gsap.to(track, { x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: ".track-wrap", start: "center center", end: () => "+=" + dist(),
          pin: true, scrub: 0.6, invalidateOnRefresh: true } });
    }
  });

  // Approach: rail fills and steps light up in turn
  gsap.to("#rail", { scaleX: 1, ease: "none",
    scrollTrigger: { trigger: ".steps", start: "top 75%", end: "bottom 60%", scrub: true } });
  gsap.from(".step", { opacity: .15, y: 30, stagger: .35, ease: "power2.out",
    scrollTrigger: { trigger: ".steps", start: "top 75%", end: "bottom 60%", scrub: true } });

  // Footer line
  gsap.from(".foot-big", { y: 60, opacity: 0, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: "footer", start: "top 80%" } });
}

if (!reduce) {
  gsap.from(".match-list li", { opacity: 0, y: 24, stagger: .05, duration: .6, ease: "power3.out",
    scrollTrigger: { trigger: ".match-list", start: "top 85%" } });
  const c = { n: 0 }, el = document.getElementById("count");
  gsap.to(c, { n: 9, duration: 1.4, ease: "power2.out", snap: { n: 1 }, onUpdate: () => el.textContent = c.n,
    scrollTrigger: { trigger: ".score", start: "top 85%", once: true } });
  gsap.from(".job", { opacity: 0, y: 40, stagger: .15, duration: .8, ease: "power3.out",
    scrollTrigger: { trigger: ".tl-wrap", start: "top 80%" } });
}
