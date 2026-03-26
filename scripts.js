/* ============================================================
   LUXEGLOW BEAUTY STUDIO — scripts.js

   Sections:
   1. Navbar scroll effect + active link tracking
   2. Mobile menu toggle
   3. Testimonial slider (arrows, dots, swipe, keyboard, auto)
   4. Scroll reveal animation
   5. Smooth scroll for anchor links
============================================================ */

document.addEventListener('DOMContentLoaded', () => {


  /* ============================================================
     1. NAVBAR — Scroll effect + Active section highlighting
     ─────────────────────────────────────────────────────────────
     Adds a frosted-glass background after 60px of scroll.
     Highlights the nav link matching the current visible section.
  ============================================================ */

  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleNavbarScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    let activeSectionId = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        activeSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === `#${activeSectionId}`
      );
    });
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // Set correct state on page load


  /* ============================================================
     2. MOBILE MENU TOGGLE
     ─────────────────────────────────────────────────────────────
     Toggles .open on the hamburger button and nav list.
     Closes automatically when any link is tapped.
  ============================================================ */

  const navToggle  = document.getElementById('navToggle');
  const navLinksEl = document.getElementById('navLinks');

  if (navToggle && navLinksEl) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinksEl.classList.toggle('open');
    });

    navLinksEl.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinksEl.classList.remove('open');
      });
    });
  }


  /* ============================================================
     3. TESTIMONIAL SLIDER
     ─────────────────────────────────────────────────────────────
     Features: prev/next arrows, dot indicators, touch swipe,
     keyboard navigation, and optional auto-advance.

     ✏️ TO DISABLE AUTO-SLIDE:   set AUTO_SLIDE = false
     ✏️ TO CHANGE SLIDE SPEED:   edit AUTO_SLIDE_INTERVAL (ms)

     HOW TO ADD A NEW TESTIMONIAL:
     - Copy a full .testimonial-card block in index.html
     - Update the look image, review text, avatar, name, label
     - The slider detects it automatically — no JS changes needed
  ============================================================ */

  const AUTO_SLIDE          = true;
  const AUTO_SLIDE_INTERVAL = 6000; // ms between auto-advances

  const track         = document.getElementById('testimonialTrack');
  const prevBtn       = document.getElementById('prevBtn');
  const nextBtn       = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('sliderDots');

  if (track && prevBtn && nextBtn && dotsContainer) {

    const cards      = Array.from(track.querySelectorAll('.testimonial-card'));
    const totalCards = cards.length;
    let currentIndex   = 0;
    let autoSlideTimer = null;

    // ── Build dot indicators (one per slide) ──────────────────
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Go to review ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.querySelectorAll('.dot'));

    // ── Core navigation ───────────────────────────────────────
    // Uses modulo wrapping so arrows loop infinitely in both directions
    function goToSlide(index) {
      currentIndex = ((index % totalCards) + totalCards) % totalCards;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
      if (AUTO_SLIDE) resetAutoSlide();
    }

    // ── Auto-slide ────────────────────────────────────────────
    function startAutoSlide() {
      autoSlideTimer = setInterval(() => goToSlide(currentIndex + 1), AUTO_SLIDE_INTERVAL);
    }

    function resetAutoSlide() {
      clearInterval(autoSlideTimer);
      startAutoSlide();
    }

    // ── Arrow buttons ─────────────────────────────────────────
    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    // ── Touch / swipe support ─────────────────────────────────
    let touchStartX = 0;

    track.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', e => {
      const delta = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(delta) >= 50) {
        goToSlide(delta > 0 ? currentIndex + 1 : currentIndex - 1);
      }
    }, { passive: true });

    // ── Keyboard navigation ───────────────────────────────────
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  goToSlide(currentIndex - 1);
      if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
    });

    // ── Initialise ────────────────────────────────────────────
    goToSlide(0);
    if (AUTO_SLIDE) startAutoSlide();

  } // end slider guard


  /* ============================================================
     4. SCROLL REVEAL ANIMATION
     ─────────────────────────────────────────────────────────────
     Elements with class .reveal in the HTML start invisible and
     fade + slide up gently as they enter the viewport.

     The observer fires early (threshold 0.08, rootMargin -30px)
     so elements are never visibly clipped before animating in.

     ✏️ TO ADD MORE ELEMENTS: add class="reveal" to any element
        in index.html — no JS changes needed.

     ✏️ DO NOT add .reveal to:
        - .service-card or .gallery-item (images need to load
          eagerly without opacity:0 blocking them)
        - anything above the fold (hero, navbar)
  ============================================================ */

  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // Animate once only
        }
      });
    }, {
      threshold: 0.08,              // Fire when 8% of the element is visible
      rootMargin: '0px 0px -30px 0px' // Trigger slightly before the element hits the bottom edge
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }


  /* ============================================================
     5. SMOOTH SCROLL — Offset-aware anchor navigation
     ─────────────────────────────────────────────────────────────
     Intercepts internal anchor clicks and scrolls to the target
     with the fixed navbar height subtracted so headings are
     never hidden behind the nav bar.
  ============================================================ */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10
      ) || 72;

      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - navHeight,
        behavior: 'smooth'
      });
    });
  });


}); // End DOMContentLoaded