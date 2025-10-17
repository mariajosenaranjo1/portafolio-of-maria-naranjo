const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.next');
const prevButton = document.querySelector('.prev');
let currentIndex = 0;

function moveToSlide(index) {
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;
  track.style.transform = `translateX(-${index * 100}%)`;
  currentIndex = index;
}

nextButton.addEventListener('click', () => moveToSlide(currentIndex + 1));
prevButton.addEventListener('click', () => moveToSlide(currentIndex - 1));