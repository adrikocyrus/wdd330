import {
  getTrendingMovies,
  getTrendingTV
} from "../api/TMDB.mjs";

import MovieCard from "../components/MovieCard.mjs";

export default async function HomePage() {
  const app = document.querySelector("#app");

  app.innerHTML = `
    <header class="navbar">
      <a href="/" class="logo">Cine<span>Pick</span></a>

      <nav aria-label="Main navigation">
        <a href="/" class="active">Home</a>
        <a href="#movies">Movies</a>
        <a href="#tv-shows">TV Shows</a>
        <a href="/?page=watchlist">Watchlist</a>
        <a href="/?page=search">Search</a>
      </nav>

      <a href="#movies" class="nav-button">Explore</a>
    </header>

    <main>
      <section class="hero">
        <div class="hero-content">
          <p class="eyebrow">YOUR NEXT FAVOURITE STARTS HERE</p>

          <h1>Discover stories<br>worth <span>watching.</span></h1>

          <p class="hero-description">
            Explore trending movies and television shows.
            Find something exciting to watch next.
          </p>

          <a href="#movies" class="primary-button">
            Explore Trending
          </a>
        </div>

        <div class="hero-decoration">
          <div class="hero-circle"></div>
          <span class="hero-star">✦</span>
          <span class="hero-text">MOVIES · SERIES · DISCOVERY</span>
        </div>
      </section>

      <section class="content-section" id="movies">
        <div class="section-heading">
          <div>
            <p class="section-label">WHAT'S POPULAR</p>
            <h2>Trending Movies</h2>
          </div>
          <span class="section-note">Updated weekly</span>
        </div>

        <div id="movies-grid" class="movie-grid">
          <p class="loading">Loading trending movies...</p>
        </div>
      </section>

      <section class="content-section tv-section" id="tv-shows">
        <div class="section-heading">
          <div>
            <p class="section-label">WORTH YOUR TIME</p>
            <h2>Trending TV Shows</h2>
          </div>
          <span class="section-note">Updated weekly</span>
        </div>

        <div id="tv-grid" class="movie-grid">
          <p class="loading">Loading trending TV shows...</p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a href="/" class="logo">Cine<span>Pick</span></a>

      <p>
        Discover your next favourite movie or series.
      </p>

      <p class="copyright">
        © ${new Date().getFullYear()} CinePick. Movie data provided by TMDB.
      </p>
    </footer>
  `;

  const moviesGrid = document.querySelector("#movies-grid");
  const tvGrid = document.querySelector("#tv-grid");

  try {
    const [movies, tvShows] = await Promise.all([
      getTrendingMovies(),
      getTrendingTV()
    ]);

    moviesGrid.innerHTML = movies
      .map((movie) => MovieCard(movie, "movie"))
      .join("");

    tvGrid.innerHTML = tvShows
      .map((show) => MovieCard(show, "tv"))
      .join("");

  } catch (error) {
    console.error("Homepage loading error:", error);

    moviesGrid.innerHTML = `
      <p class="error-message">
        Unable to load trending movies. Please try again.
      </p>
    `;

    tvGrid.innerHTML = `
      <p class="error-message">
        Unable to load trending TV shows. Please try again.
      </p>
    `;
  }
}