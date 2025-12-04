// Pause carousel on hover
const carousel = document.querySelector('#birthdayCarousel');

if (carousel) {
  carousel.addEventListener('mouseenter', () => {
    bootstrap.Carousel.getInstance(carousel).pause();
  });
  carousel.addEventListener('mouseleave', () => {
    bootstrap.Carousel.getInstance(carousel).cycle();
  });
}
