import { IMAGE_BASE_URL } from '../api/TMDB.mjs';

export function createMovieCard(item, mediaType = 'movie') {
  const title = item.title || item.name || 'Untitled';
  const rawDate = item.release_date || item.first_air_date || '';
  const year = rawDate ? rawDate.split('-')[0] : 'N/A';
  const rating = item.vote_average ? item.vote_average.toFixed(1) : 'NR';
  const posterUrl = item.poster_path
    ? `${IMAGE_BASE_URL}${item.poster_path}`
    : 'https://placeholder.com';

  const article = document.createElement('article');
  article.className = 'movie-card';

  article.innerHTML = `
    <a href="./details/index.html?id=${item.id}&type=${mediaType}">
      <img src="${posterUrl}" alt="${title} poster" loading="lazy" />
      <div class="card-info">
        <h3 class="card-title">${title}</h3>
        <div class="card-meta">
          <span>${year}</span>
          <span class="card-rating">★ ${rating}</span>
        </div>
      </div>
    </a>
  `;

  return article;
}