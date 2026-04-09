/* ==============================================
   main.js – Comportamentos UX/UI
   1. Navbar: adiciona classe "scrolled" ao rolar
   2. IntersectionObserver: revela elementos ao scroll
   3. Smooth scroll para âncoras internas
   4. Destaca o link ativo da navbar ao rolar
   5. Owl Carousel: inicialização do carrossel
 ============================================== */

(function () {
  'use strict';

  /* ------------------------------------------
     1. NAVBAR – classe "scrolled" ao rolar
        Adiciona sombra e solidifica o fundo
  ------------------------------------------ */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // Executa na carga (caso já esteja rolado)


  /* ------------------------------------------
     2. REVEAL – anima elementos ao entrar na
        viewport via IntersectionObserver
        Adicione class="reveal" (+ reveal-delay-N)
        aos elementos que deseja animar.
  ------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Desconecta após revelar (otimização)
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }


  /* ------------------------------------------
     3. SMOOTH SCROLL – âncoras internas
        Fecha o menu mobile ao clicar num link
  ------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;

      e.preventDefault();

      // Fecha o menu mobile (Bootstrap collapse)
      const navCollapse = document.getElementById('mainNav');
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }

      // Offset para compensar a navbar sticky
      const navHeight = navbar ? navbar.offsetHeight : 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });


  /* ------------------------------------------
     4. ACTIVE NAV LINK – destaca o link ativo
        conforme a seção visível na viewport
  ------------------------------------------ */
  const sections   = document.querySelectorAll('section[id]');
  const navLinks   = document.querySelectorAll('.navbar-btpsycho .nav-link');
  const navHeight  = navbar ? navbar.offsetHeight : 0;

  function setActiveLink() {
    let currentId = '';

    sections.forEach((section) => {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY >= sectionTop - navHeight - 60) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();


  /* ------------------------------------------
     5. OWL CAROUSEL – inicialização do
        carrossel de serviços
  ------------------------------------------ */
  $(document).ready(function(){
    $('.servicos-carousel').owlCarousel({
      loop: true,
      margin: 30,
      nav: true,
      dots: true,
      autoplay: false,
      autoplayHoverPause: true,
      center: true,
      navText: [
        '<i class="bi bi-chevron-left" aria-hidden="true"></i>',
        '<i class="bi bi-chevron-right" aria-hidden="true"></i>'
      ],
      responsive: {
        0: {
          items: 1,
          stagePadding: 20
        },
        576: {
          items: 1,
          stagePadding: 40
        },
        768: {
          items: 1,
          stagePadding: 60
        },
        992: {
          items: 1,
          stagePadding: 80
        }
      }
    });
  });

})();
