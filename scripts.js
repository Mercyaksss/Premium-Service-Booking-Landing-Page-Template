/* ============================================================
   LUXEGLOW BEAUTY STUDIO — scripts.js

   What this file controls:
   1. Floating "Book Now" button — appears after hero section
   2. Navbar scroll effect + active page link highlight
   3. Mobile hamburger menu
   4. Testimonial slider (arrows, dots, swipe, auto-advance)
   5. Scroll reveal animation (fade-in as you scroll)
   6. Smooth scrolling for nav links
============================================================ */

document.addEventListener('DOMContentLoaded', () => {


  /* ============================================================
     1. FLOATING BOOK BUTTON
     Shows the fixed WhatsApp button once the user scrolls past
     the hero section. Hides it again if they scroll back to top.

     The button element is in index.html (id="floatBook").
     Its style is in style.css (.float-book / .float-book.visible).
  ============================================================ */

  const floatBook = document.getElementById('floatBook');
  const heroSection = document.getElementById('home');

  if (floatBook && heroSection) {
    function toggleFloatBook() {
      // Show the button once the user has scrolled past the hero
      const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
      floatBook.classList.toggle('visible', window.scrollY > heroBottom - 100);
    }

    window.addEventListener('scroll', toggleFloatBook, { passive: true });
    toggleFloatBook(); // Check on page load in case user refreshes mid-page
  }


  /* ============================================================
     2. NAVBAR — Scroll effect + Active link highlight
     After 60px of scroll: the navbar gets a frosted glass background.
     The nav link for the section currently in view gets highlighted.
  ============================================================ */

  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleNavbarScroll() {
    // Add frosted glass background after scrolling 60px
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    // Find which section is currently in view
    let activeSectionId = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        activeSectionId = section.getAttribute('id');
      }
    });

    // Highlight the matching nav link
    navLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === `#${activeSectionId}`
      );
    });
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // Run once on load to set correct initial state


  /* ============================================================
     3. MOBILE MENU
     The hamburger button toggles the nav open/closed on mobile.
     Tapping any nav link automatically closes the menu.
  ============================================================ */

  const navToggle  = document.getElementById('navToggle');
  const navLinksEl = document.getElementById('navLinks');

  if (navToggle && navLinksEl) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinksEl.classList.toggle('open');
    });

    // Close menu when any link is tapped
    navLinksEl.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinksEl.classList.remove('open');
      });
    });
  }


  /* ============================================================
     4. TESTIMONIAL SLIDER
     Handles the left/right arrows, dot indicators, touch swipe,
     and keyboard navigation for the reviews section.

     To add a new review: copy a .testimonial-card block in
     index.html and paste it inside #testimonialTrack.
     The slider picks it up automatically — no changes needed here.

     To turn off auto-advance: set AUTO_SLIDE to false.
     To change the speed: edit AUTO_SLIDE_INTERVAL (in milliseconds).
     6000 = 6 seconds between slides.
  ============================================================ */

  const AUTO_SLIDE          = true;
  const AUTO_SLIDE_INTERVAL = 6000;

  const track         = document.getElementById('testimonialTrack');
  const prevBtn       = document.getElementById('prevBtn');
  const nextBtn       = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('sliderDots');

  if (track && prevBtn && nextBtn && dotsContainer) {

    const cards      = Array.from(track.querySelectorAll('.testimonial-card'));
    const totalCards = cards.length;
    let currentIndex   = 0;
    let autoSlideTimer = null;

    // Create one dot button per slide
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Go to review ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.querySelectorAll('.dot'));

    // Move to a specific slide by index
    // Wraps around at both ends so it loops infinitely
    function goToSlide(index) {
      currentIndex = ((index % totalCards) + totalCards) % totalCards;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
      if (AUTO_SLIDE) resetAutoSlide();
    }

    function startAutoSlide() {
      autoSlideTimer = setInterval(() => goToSlide(currentIndex + 1), AUTO_SLIDE_INTERVAL);
    }

    // Restart the auto-slide timer after manual navigation
    function resetAutoSlide() {
      clearInterval(autoSlideTimer);
      startAutoSlide();
    }

    // Arrow buttons
    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    // Touch swipe support (mobile)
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

    // Keyboard arrow key support
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  goToSlide(currentIndex - 1);
      if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
    });

    // Start everything
    goToSlide(0);
    if (AUTO_SLIDE) startAutoSlide();

  }


  /* ============================================================
     5. SCROLL REVEAL ANIMATION
     Any element with class="reveal" in index.html will start
     invisible and gently fade + rise into view when scrolled to.

     Where to add class="reveal" in index.html:
       - Section headers:     <div class="section-header reveal">
       - About grid:          <div class="about-grid reveal">
       - Why cards:           <div class="why-card reveal">
       - Testimonial wrapper: <div class="slider-wrapper reveal">
       - Booking CTA:         <div class="booking-inner reveal">
       - Final CTA:           <div class="final-cta-inner reveal">
       - Footer grid:         <div class="footer-grid reveal">

     Do NOT add reveal to service cards or gallery items —
     those need to load immediately without opacity:0 blocking them.
  ============================================================ */

  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // Only animate once
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }


  /* ============================================================
     6. SMOOTH SCROLL
     When a nav link or button pointing to a section anchor is
     clicked, the page scrolls smoothly to that section.
     The navbar height is subtracted so the heading isn't
     hidden behind the fixed nav bar.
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