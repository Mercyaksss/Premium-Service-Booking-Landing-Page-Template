/* ============================================================
   LUXEGLOW BEAUTY STUDIO — scripts.js
   Clean & Easy-to-Edit Version for Template Sales
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     1. NAVBAR — Scroll effect + Active section highlighting
  ============================================================ */

  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleNavbarScroll() {
    // Add frosted glass effect when scrolling
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    // Highlight active nav link
    let activeSectionId = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        activeSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeSectionId}`);
    });
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // Initial call


  /* ============================================================
     2. MOBILE MENU TOGGLE
  ============================================================ */

  const navToggle = document.getElementById('navToggle');
  const navLinksEl = document.getElementById('navLinks');

  if (navToggle && navLinksEl) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinksEl.classList.toggle('open');
    });

    // Close menu when any link is clicked
    navLinksEl.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinksEl.classList.remove('open');
      });
    });
  }


  /* ============================================================
     3. TESTIMONIAL SLIDER
  ============================================================ */

  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('sliderDots');

  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

  const cards = Array.from(track.querySelectorAll('.testimonial-card'));
  const totalCards = cards.length;
  if (totalCards === 0) return;

  let currentIndex = 0;
  let autoSlideTimer = null;

  const AUTO_SLIDE = true;
  const AUTO_SLIDE_INTERVAL = 6000;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = `dot${i === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Go to review ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.querySelectorAll('.dot'));

  function goToSlide(index) {
    currentIndex = ((index % totalCards) + totalCards) % totalCards;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));

    if (AUTO_SLIDE) resetAutoSlide();
  }

  function startAutoSlide() {
    autoSlideTimer = setInterval(() => goToSlide(currentIndex + 1), AUTO_SLIDE_INTERVAL);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    startAutoSlide();
  }

  prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  // Touch swipe support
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

  // Keyboard support
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
  });

  // Initialize slider
  goToSlide(0);
  if (AUTO_SLIDE) startAutoSlide();


  /* ============================================================
     4. SCROLL REVEAL ANIMATION
  ============================================================ */

  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* ============================================================
     5. SMOOTH SCROLL FOR ANCHOR LINKS
  ============================================================ */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });

}); // End DOMContentLoaded