import './main.js';
import './parents.scss';
import { initCarousel } from './carousel.js';

initCarousel({
  track: document.querySelector('.parents-shop-track'),
  cardSelector: '.parents-shop-card',
  pagination: document.querySelector('.parents-carousel-dots'),
  previous: document.querySelector('.parents-carousel-prev'),
  next: document.querySelector('.parents-carousel-next'),
});
