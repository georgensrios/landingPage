// Lógica para Navbar Sticky ganhar sombra ao rolar
document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.getElementById('mainNav');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
});
