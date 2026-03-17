/**
 * animations.js
 * All GSAP ScrollTrigger animation definitions.
 * Called from main.js after GSAP + ScrollTrigger are registered.
 */

// Called from main.js AFTER preloader exits
window.playHeroIntro = function () {
  const heroTL = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTL
    .to(".hero-text", { scale: 1, duration: 1.2, ease: "expo.out" })
    .to(".hero-label", { opacity: 1, y: 0, duration: 0.8 }, "-=0.8")
    .to(".hero-tags",  { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, "-=0.5")
    .to(".hero-stats", { opacity: 1, y: 0, duration: 0.7 }, "-=0.4");
};

function initAnimations() {

  // ── Register ScrollTrigger plugin ──
  gsap.registerPlugin(ScrollTrigger);

  // ── 2. HERO — text scales as you scroll out ──
  gsap.to(".hero-text", {
    scale: 1.08,
    y: -40,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 1.2
    }
  });

  // ── 3. HERO PHOTO — fades in as you scroll into the hero section ──
  gsap.to(".hero-photo", {
    opacity: 0.45,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "60% top",
      scrub: 1.5
    }
  });

  // ── 4. ABOUT CARDS — fan out on scroll ──
  // Card 1 rotates left
  gsap.to(".card-1", {
    rotation: -15,
    x: -30,
    scrollTrigger: {
      trigger: ".about",
      start: "top 70%",
      end: "center 40%",
      scrub: 1.5
    }
  });

  // Card 2 stays center but rises slightly
  gsap.to(".card-2", {
    y: -20,
    scrollTrigger: {
      trigger: ".about",
      start: "top 70%",
      end: "center 40%",
      scrub: 1.5
    }
  });

  // Card 3 rotates right
  gsap.to(".card-3", {
    rotation: 15,
    x: 30,
    scrollTrigger: {
      trigger: ".about",
      start: "top 70%",
      end: "center 40%",
      scrub: 1.5
    }
  });

  // About copy slides in from left
  gsap.from(".about-copy", {
    x: -50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".about",
      start: "top 75%"
    }
  });

  // ── 5. SERVICES — Work label reveal ──
  gsap.to(".services-work-label", {
    opacity: 1,
    x: 0,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".services",
      start: "top 70%"
    }
  });

  gsap.from(".services-inner", {
    y: 30,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".services",
      start: "top 75%"
    }
  });

  // ── 6. WORKS GRID — staggered card reveal ──
  gsap.to(".work-card", {
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".works",
      start: "top 78%"
    }
  });

  // Section label fade
  gsap.from(".section-label", {
    opacity: 0,
    y: 16,
    duration: 0.6,
    scrollTrigger: {
      trigger: ".works",
      start: "top 80%"
    }
  });

  // ── 7. BIO SECTION ──
  gsap.to(".bio-inner", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".bio",
      start: "top 75%"
    }
  });

  // ── 8. PROCESS ROWS — highlight in sequence on scroll ──
  const rows = document.querySelectorAll(".process-row");

  // First reveal all rows (fade in)
  gsap.to(".process-row", {
    opacity: 1,
    y: 0,
    stagger: 0.1,
    duration: 0.6,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".process-list",
      start: "top 80%"
    }
  });

  // Then add active highlight per row as each scrolls to center
  rows.forEach((row, i) => {
    ScrollTrigger.create({
      trigger: row,
      start: "top 60%",
      end: "bottom 40%",
      onEnter: ()    => activateRow(i),
      onEnterBack: () => activateRow(i),
      onLeave: ()    => deactivateRow(i),
      onLeaveBack: () => deactivateRow(i)
    });
  });

  function activateRow(index) {
    rows.forEach((r, i) => {
      r.classList.toggle("active", i === index);
    });
  }

  function deactivateRow(index) {
    // Only deactivate if no other trigger is currently active
    // (handled naturally by onEnter/onEnterBack of neighboring rows)
    rows[index].classList.remove("active");
  }

  // ── 9. CONTACT SECTION — staggered reveal ──
  const contactEls = [
    ".contact-eyebrow",
    ".contact-heading",
    ".contact-actions",
    ".contact-info",
    ".socials-row"
  ];

  gsap.to(contactEls, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".contact",
      start: "top 75%"
    }
  });

  // ── 10. PARALLAX — subtle on hero label ──
  gsap.to(".hero-label", {
    y: -30,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 2
    }
  });

  // ── 11. FAN CARDS — smooth GSAP hover ──
  // Store the scroll-driven "resting" rotation per card so we can
  // return to it (not zero) on mouse-leave.
  const fanCards = [
    { el: document.querySelector(".card-1"), restRotation: -15, restX: -30 },
    { el: document.querySelector(".card-2"), restRotation: 0,   restX: 0   },
    { el: document.querySelector(".card-3"), restRotation: 15,  restX: 30  }
  ];

  // Offset for the card that is hovered — lifts up and scales
  const HOVER_Y       = -28;
  const HOVER_SCALE   = 1.06;
  const SIBLING_PUSH  = 14;   // px extra x-push on non-hovered cards
  const SIBLING_DIM   = 0.55; // opacity of background cards while one is hovered
  const DURATION_IN   = 0.45;
  const DURATION_OUT  = 0.55;
  const EASE_IN       = "power3.out";
  const EASE_OUT      = "power2.out";

  fanCards.forEach(({ el }, i) => {
    if (!el) return;

    el.addEventListener("mouseenter", () => {
      // gsap.set is synchronous and frame-0 — guarantees z-index is applied
      // before the browser paints, avoiding any one-frame clip from a sibling
      fanCards.forEach(({ el: other }, j) => {
        if (!other) return;
        gsap.set(other, { zIndex: i === j ? 20 : j });
      });

      fanCards.forEach(({ el: other, restRotation, restX }, j) => {
        if (!other) return;
        if (i === j) {
          gsap.to(other, {
            y: HOVER_Y,
            scale: HOVER_SCALE,
            rotation: restRotation * 0.4,
            x: restX,
            opacity: 1,
            force3D: false,
            duration: DURATION_IN,
            ease: EASE_IN,
            overwrite: true
          });
        } else {
          const direction = j < i ? -1 : 1;
          gsap.to(other, {
            x: restX + direction * SIBLING_PUSH,
            rotation: restRotation,
            opacity: SIBLING_DIM,
            scale: 0.97,
            force3D: false,
            duration: DURATION_IN,
            ease: EASE_IN,
            overwrite: true
          });
        }
      });
    });

    el.addEventListener("mouseleave", () => {
      fanCards.forEach(({ el: other, restRotation, restX }, j) => {
        if (!other) return;
        gsap.to(other, {
          y: 0,
          scale: 1,
          rotation: restRotation,
          x: restX,
          opacity: 1,
          force3D: false,
          duration: DURATION_OUT,
          ease: EASE_OUT,
          overwrite: true,
          onComplete: () => gsap.set(other, { zIndex: j + 1 })
        });
      });
    });
  });

  // ── 12. MAGNETIC BUTTONS ──
  document.querySelectorAll(".btn, .nav-cta, .bio-cta").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      gsap.to(btn, {
        x: (e.clientX - cx) * 0.32,
        y: (e.clientY - cy) * 0.32,
        duration: 0.35,
        ease: "power2.out"
      });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
    });
  });

  // ── 13. SKILLS BARS ──
  gsap.to(".skill-row", {
    opacity: 1,
    x: 0,
    stagger: 0.1,
    duration: 0.7,
    ease: "power3.out",
    scrollTrigger: { trigger: ".skills", start: "top 78%" }
  });

  document.querySelectorAll(".skill-fill").forEach((fill) => {
    const target = fill.dataset.width;
    gsap.to(fill, {
      width: target + "%",
      duration: 1.4,
      ease: "power3.out",
      scrollTrigger: { trigger: ".skills", start: "top 75%" }
    });
  });

  gsap.to(".tool-pill", {
    opacity: 1,
    y: 0,
    stagger: 0.06,
    duration: 0.5,
    ease: "power3.out",
    scrollTrigger: { trigger: ".tools-row", start: "top 85%" }
  });

}
