import {
  searchMovies,
  searchTVShows
} from "../api/TMDB.mjs";

import MovieCard from "../components/MovieCard.mjs";

export default function SearchPage() {
  const app = document.querySelector("#app");

  app.innerHTML = `
    <header class="navbar">
      <a href="/" class="logo">Cine<span>Pick</span></a>

      <nav aria-label="Main navigation">
        <a href="/">Home</a>
        <a href="/?page=watchlist">Watchlist</a>
        <a href="/?page=search" class="active">Search</a>
      </nav>
    </header>

    <main class="search-page">

      <section class="search-hero">
        <h1>Find Your Next Favourite</h1>

        <p>
          Search for movies and television shows.
        </p>

        <form id="search-form" class="search-form">
          <input
            type="search"
            id="search-input"
            placeholder="Search movies or TV shows..."
            aria-label="Search movies or TV shows"
            required
          >

          <button type="submit">
            Search
          </button>
        </form>
      </section>

      <section class="content-section">
        <div id="search-results">
          <p>Enter a title to discover movies and TV shows.</p>
        </div>
      </section>

    </main>
  `;

  const searchForm = document.querySelector("#search-form");
  const searchInput = document.querySelector("#search-input");
  const searchResults = document.querySelector("#search-results");

  searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const query = searchInput.value.trim();

    if (!query) {
      return;
    }

    searchResults.innerHTML = `
      <p class="loading">Searching movies and TV shows...</p>
    `;

    try {
      const [movies, tvShows] = await Promise.all([
        searchMovies(query),
        searchTVShows(query)
      ]);

      if (movies.length === 0 && tvShows.length === 0) {
        searchResults.innerHTML = `
          <div class="empty-results">
            <h2>No results found</h2>
            <p>Try searching for another movie or TV show.</p>
          </div>
        `;

        return;
      }

      searchResults.innerHTML = `
        <section class="content-section">
          <div class="section-heading">
            <h2>Movies</h2>
          </div>

          <div class="movie-grid">
            ${
              movies.length
                ? movies.map(movie => MovieCard(movie, "movie")).join("")
                : "<p>No matching movies found.</p>"
            }
          </div>
        </section>

        <section class="content-section">
          <div class="section-heading">
            <h2>TV Shows</h2>
          </div>

          <div class="movie-grid">
            ${
              tvShows.length
                ? tvShows.map(show => MovieCard(show, "tv")).join("")
                : "<p>No matching TV shows found.</p>"
            }
          </div>
        </section>
      `;

    } catch (error) {
      console.error("Search error:", error);

      searchResults.innerHTML = `
        <p class="error-message">
          Unable to complete your search. Please try again.
        </p>
      `;
    }
  });
}