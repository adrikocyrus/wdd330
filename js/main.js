import { initHomePage } from './pages/HomePage.mjs';

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('trending-movies')) {
    initHomePage();
  }
});