import {
  searchMovies,
  searchTVShows,
  getMovieGenres,
  getTVGenres
} from "../api/TMDB.mjs";

import MovieCard from "../components/MovieCard.mjs";

export default function SearchPage() {
  const app = document.querySelector("#app");

  // Store search results
  let movies = [];
  let tvShows = [];

  // Store available genres
  let movieGenres = [];
  let tvGenres = [];

  // Display search page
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
          Discover movies and television shows.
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

        <div class="search-filters">

          <div class="filter-group">

            <label for="media-type">Content Type</label>

            <select id="media-type">
              <option value="all">All Content</option>
              <option value="movie">Movies</option>
              <option value="tv">TV Shows</option>
            </select>

          </div>

          <div class="filter-group">

            <label for="genre-filter">Genre</label>

            <select id="genre-filter">
              <option value="all">All Genres</option>
            </select>

          </div>

          <div class="filter-group">

            <label for="sort-filter">Sort By</label>

            <select id="sort-filter">
              <option value="popularity">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="title">Title A-Z</option>
            </select>

          </div>

        </div>

      </section>

      <section class="content-section">

        <div id="search-results">
          <p>Enter a title to discover movies and TV shows.</p>
        </div>

      </section>

    </main>
  `;

  // Select page elements
  const searchForm = document.querySelector("#search-form");
  const searchInput = document.querySelector("#search-input");
  const searchResults = document.querySelector("#search-results");

  const mediaTypeSelect = document.querySelector("#media-type");
  const genreFilter = document.querySelector("#genre-filter");
  const sortFilter = document.querySelector("#sort-filter");

  // Load genres from TMDB
  async function loadGenres() {
    try {
      const [movieData, tvData] = await Promise.all([
        getMovieGenres(),
        getTVGenres()
      ]);

      movieGenres = movieData;
      tvGenres = tvData;

      updateGenreOptions();

    } catch (error) {
      console.error("Unable to load genres:", error);
    }
  }

  // Update genre dropdown based on selected content type
  function updateGenreOptions() {
    const mediaType = mediaTypeSelect.value;

    let availableGenres = [];

    if (mediaType === "movie") {
      availableGenres = movieGenres;
    } else if (mediaType === "tv") {
      availableGenres = tvGenres;
    } else {
      availableGenres = [
        ...movieGenres,
        ...tvGenres
      ].filter(
        (genre, index, genres) =>
          genres.findIndex(item => item.name === genre.name) === index
      );
    }

    genreFilter.innerHTML = `
      <option value="all">All Genres</option>

      ${availableGenres.map(genre => `
        <option value="${genre.id}">
          ${genre.name}
        </option>
      `).join("")}
    `;
  }

  // Sort content
  function sortResults(items) {
    const sortBy = sortFilter.value;

    const sortedItems = [...items];

    if (sortBy === "popularity") {
      sortedItems.sort(
        (a, b) => b.popularity - a.popularity
      );
    }

    if (sortBy === "rating") {
      sortedItems.sort(
        (a, b) => b.vote_average - a.vote_average
      );
    }

    if (sortBy === "title") {
      sortedItems.sort((a, b) => {
        const titleA = (a.title || a.name || "").toLowerCase();
        const titleB = (b.title || b.name || "").toLowerCase();

        return titleA.localeCompare(titleB);
      });
    }

    return sortedItems;
  }

  // Filter content by genre
  function filterByGenre(items) {
    const selectedGenre = genreFilter.value;

    if (selectedGenre === "all") {
      return items;
    }

    return items.filter(item =>
      item.genre_ids?.includes(Number(selectedGenre))
    );
  }

  // Display search results
  function renderResults() {
    const mediaType = mediaTypeSelect.value;

    let filteredMovies = filterByGenre(movies);
    let filteredTVShows = filterByGenre(tvShows);

    // Sort filtered results
    filteredMovies = sortResults(filteredMovies);
    filteredTVShows = sortResults(filteredTVShows);

    // Display empty results message
    if (
      filteredMovies.length === 0 &&
      filteredTVShows.length === 0
    ) {
      searchResults.innerHTML = `
        <div class="empty-results">
          <h2>No results found</h2>
          <p>
            Try another search term or change your filters.
          </p>
        </div>
      `;

      return;
    }

    searchResults.innerHTML = `

      ${
        mediaType !== "tv"
          ? `
            <section class="content-section">

              <div class="section-heading">
                <h2>Movies (${filteredMovies.length})</h2>
              </div>

              <div class="movie-grid">

                ${
                  filteredMovies.length
                    ? filteredMovies
                        .map(movie => MovieCard(movie, "movie"))
                        .join("")
                    : "<p>No matching movies found.</p>"
                }

              </div>

            </section>
          `
          : ""
      }

      ${
        mediaType !== "movie"
          ? `
            <section class="content-section">

              <div class="section-heading">
                <h2>TV Shows (${filteredTVShows.length})</h2>
              </div>

              <div class="movie-grid">

                ${
                  filteredTVShows.length
                    ? filteredTVShows
                        .map(show => MovieCard(show, "tv"))
                        .join("")
                    : "<p>No matching TV shows found.</p>"
                }

              </div>

            </section>
          `
          : ""
      }

    `;
  }

  // Handle search submission
  searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const query = searchInput.value.trim();

    if (!query) {
      return;
    }

    const mediaType = mediaTypeSelect.value;

    searchResults.innerHTML = `
      <p class="loading">
        Searching movies and TV shows...
      </p>
    `;

    try {
      // Reset previous results
      movies = [];
      tvShows = [];

      // Search according to selected content type
      if (mediaType === "all" || mediaType === "movie") {
        movies = await searchMovies(query);
      }

      if (mediaType === "all" || mediaType === "tv") {
        tvShows = await searchTVShows(query);
      }

      renderResults();

    } catch (error) {
      console.error("Search error:", error);

      searchResults.innerHTML = `
        <p class="error-message">
          Unable to complete your search. Please try again.
        </p>
      `;
    }
  });

  // Update genre options when content type changes
  mediaTypeSelect.addEventListener("change", () => {
    updateGenreOptions();

    if (searchInput.value.trim()) {
      searchForm.requestSubmit();
    }
  });

  // Apply genre filtering
  genreFilter.addEventListener("change", () => {
    renderResults();
  });

  // Apply sorting
  sortFilter.addEventListener("change", () => {
    renderResults();
  });

  // Load available genres
  loadGenres();
}