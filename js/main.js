/**
 * main.js
 * Initialises: Lenis, GSAP, Preloader, Custom Cursor, Mobile Menu.
 */

(function () {
  "use strict";

  // ── Footer year ──
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── Image placeholder fallback ──
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function () {
      this.style.display = "none";
      const parent = this.parentElement;
      if (parent) {
        const gradients = [
          "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
          "linear-gradient(135deg, #1e0a2e 0%, #2d1b69 50%, #5b4bdb 100%)",
          "linear-gradient(135deg, #0a1e2e 0%, #0d3b61 50%, #1a7fa8 100%)",
          "linear-gradient(135deg, #1e1a0a 0%, #4a3d0c 50%, #8a7019 100%)"
        ];
        parent.style.background = gradients[Math.floor(Math.random() * gradients.length)];
        parent.style.minHeight = parent.style.minHeight || "200px";
      }
    });
  });

  // =========================================================
  // PRELOADER
  // =========================================================
  const preloader     = document.getElementById("preloader");
  const preloaderBar  = document.getElementById("preloaderBar");
  const preloaderCount = document.getElementById("preloaderCount");
  const letters       = document.querySelectorAll(".preloader-name span");

  // Stagger letters in
  gsap.to(letters, {
    y: 0,
    duration: 0.7,
    stagger: 0.07,
    ease: "power3.out",
    delay: 0.2
  });

  // Animated counter + bar fill
  let count = 0;
  const countInterval = setInterval(() => {
    count = Math.min(count + Math.floor(Math.random() * 12) + 4, 100);
    preloaderCount.textContent = count;
    gsap.to(preloaderBar, { width: count + "%", duration: 0.3, ease: "power1.out" });
    if (count >= 100) {
      clearInterval(countInterval);
      exitPreloader();
    }
  }, 60);

  function exitPreloader() {
    // Brief pause at 100%, then slide preloader up
    gsap.timeline({ delay: 0.3 })
      .to(letters, {
        y: "-110%",
        stagger: 0.05,
        duration: 0.5,
        ease: "power3.in"
      })
      .to(preloader, {
        yPercent: -100,
        duration: 0.8,
        ease: "power3.inOut",
        onComplete: () => {
          preloader.style.display = "none";
          // Boot the rest of the site
          bootSite();
        }
      }, "-=0.2");
  }

  // =========================================================
  // SITE BOOT — runs after preloader exits
  // =========================================================
  function bootSite() {

    // ── Lenis smooth scroll ──
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: "vertical",
      gestureDirection: "vertical",
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2
    });

    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", ScrollTrigger.update);

    // ── Initial hero states ──
    gsap.set(".hero-text",  { scale: 0.6 });
    gsap.set(".hero-label", { opacity: 0, y: 20 });

    // ── Register all scroll animations ──
    initAnimations();

    // ── Hero entrance (now that preloader is gone) ──
    window.playHeroIntro();

    // ── Nav active highlight on scroll ──
    const sections = document.querySelectorAll("section[id]");
    const navLinks  = document.querySelectorAll(".nav-link");

    function updateNav() {
      const scrollY = window.scrollY;
      sections.forEach((section) => {
        const top    = section.offsetTop - 120;
        const bottom = top + section.offsetHeight;
        const id     = section.getAttribute("id");
        if (scrollY >= top && scrollY < bottom) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              "nav-link--active",
              link.getAttribute("href") === `#${id}`
            );
          });
        }
      });
    }
    window.addEventListener("scroll", updateNav, { passive: true });
  }

  // =========================================================
  // CUSTOM CURSOR
  // =========================================================
  const dot  = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");

  if (dot && ring && window.matchMedia("(pointer: fine)").matches) {

    // Show cursors once mouse moves for the first time
    let cursorReady = false;

    const moveX  = gsap.quickTo(dot,  "x", { duration: 0.1, ease: "none" });
    const moveY  = gsap.quickTo(dot,  "y", { duration: 0.1, ease: "none" });
    const ringX  = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
    const ringY  = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });

    document.addEventListener("mousemove", (e) => {
      moveX(e.clientX); moveY(e.clientY);
      ringX(e.clientX); ringY(e.clientY);
      if (!cursorReady) {
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
        cursorReady = true;
      }
    });

    // Hover states
    const hoverEls = "a, button, .btn, .nav-cta, .bio-cta, .work-card-arrow";
    const cardEls  = ".work-card, .fan-card";

    document.querySelectorAll(hoverEls).forEach((el) => {
      el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
      el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
    });

    document.querySelectorAll(cardEls).forEach((el) => {
      el.addEventListener("mouseenter", () => document.body.classList.add("cursor-card"));
      el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-card"));
    });

    document.addEventListener("mouseleave", () => document.body.classList.add("cursor-hidden"));
    document.addEventListener("mouseenter", () => document.body.classList.remove("cursor-hidden"));
  }

  // =========================================================
  // MOBILE HAMBURGER MENU
  // =========================================================
  const hamburger  = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  if (hamburger && mobileMenu) {
    let menuOpen = false;

    function toggleMenu() {
      menuOpen = !menuOpen;
      hamburger.classList.toggle("is-open", menuOpen);
      mobileMenu.classList.toggle("is-open", menuOpen);
      hamburger.setAttribute("aria-expanded", menuOpen);
      mobileMenu.setAttribute("aria-hidden", !menuOpen);
      // Prevent body scroll while menu is open
      document.body.style.overflow = menuOpen ? "hidden" : "";
    }

    hamburger.addEventListener("click", toggleMenu);

    // Close on link click
    mobileMenu.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (menuOpen) toggleMenu();
      });
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuOpen) toggleMenu();
    });
  }

})();
