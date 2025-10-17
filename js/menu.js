//Menu responsive
const menuToggle = document.getElementById('menuToggle');
const navLinksContainer = document.getElementById('main-nav');

menuToggle.addEventListener('click', () => {
  navLinksContainer.classList.toggle('show');
});