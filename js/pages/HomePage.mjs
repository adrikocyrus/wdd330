import { getTrendingMovies, getTrendingTVShows } from '../api/TMDB.mjs';
import { createMovieCard } from '../components/MovieCard.mjs';

export async function initHomePage() {
  const moviesContainer = document.getElementById('trending-movies');
  const tvContainer = document.getElementById('trending-tv');

  try {
    const movies = await getTrendingMovies();
    moviesContainer.innerHTML = '';
    movies.slice(0, 8).forEach((movie) => {
      moviesContainer.appendChild(createMovieCard(movie, 'movie'));
    });
  } catch (error) {
    moviesContainer.innerHTML = `<p class="status-msg">Unable to load trending movies. Please check your API key or connection.</p>`;
    console.error(error);
  }

  try {
    const shows = await getTrendingTVShows();
    tvContainer.innerHTML = '';
    shows.slice(0, 8).forEach((show) => {
      tvContainer.appendChild(createMovieCard(show, 'tv'));
    });
  } catch (error) {
    tvContainer.innerHTML = `<p class="status-msg">Unable to load trending TV shows. Please check your API key or connection.</p>`;
    console.error(error);
  }
}