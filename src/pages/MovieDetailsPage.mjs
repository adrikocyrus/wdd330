import {
  getMovieDetails,
  getMovieCredits,
  getMovieVideos,
  getProfileUrl,
} from "../api/TMDB.mjs";

import {
  getMovieRatings,
  getExternalRatings,
} from "../api/OMDb.mjs";

import {
  addToWatchlist,
  removeFromWatchlist,
  isInWatchlist,
} from "../utils/Watchlist.mjs";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";

export default async function MovieDetailsPage(movieId) {
  const app = document.querySelector("#app");

  // Display loading message
  app.innerHTML = `
    <div class="loading">
      <p>Loading movie details...</p>
    </div>
  `;

  try {
    // Get movie information from TMDB
    const movie = await getMovieDetails(movieId);

    // Get movie credits and videos
    let credits = { cast: [], crew: [] };
    let videos = { results: [] };

    const [creditsResult, videosResult] = await Promise.allSettled([
      getMovieCredits(movieId),
      getMovieVideos(movieId),
    ]);

    if (creditsResult.status === "fulfilled") {
      credits = creditsResult.value;
    } else {
      console.error("Movie credits unavailable:", creditsResult.reason);
    }

    if (videosResult.status === "fulfilled") {
      videos = videosResult.value;
    } else {
      console.error("Movie videos unavailable:", videosResult.reason);
    }

    // Get additional information from OMDb
    let omdbMovie = null;
    let externalRatings = null;

    if (movie.imdb_id) {
      try {
        omdbMovie = await getMovieRatings(movie.imdb_id);
        externalRatings = getExternalRatings(omdbMovie);
      } catch (error) {
        console.error("OMDb information unavailable:", error.message);
      }
    }

    // Find movie director
    const director = credits.crew.find(
      person => person.job === "Director"
    );

    // Get the first 10 cast members
    const castMembers = credits.cast.slice(0, 10);

    // Find an official YouTube trailer
    const trailer =
      videos.results.find(
        video =>
          video.site === "YouTube" &&
          video.type === "Trailer" &&
          video.official === true
      ) ||
      videos.results.find(
        video =>
          video.site === "YouTube" &&
          video.type === "Trailer"
      );

    // Display movie details
    app.innerHTML = `
      <header class="details-header">
        <a href="/" class="logo">CinePick</a>
        <a href="/" class="back-link">← Back to Home</a>
      </header>

      <main>

        <section
          class="movie-details"
          style="background-image: linear-gradient(rgba(16,21,34,.92), rgba(16,21,34,.96)), url('${IMAGE_BASE_URL}w1280${movie.backdrop_path || ""}')"
        >

          <div class="details-content">

            <img
              class="details-poster"
              src="${
                movie.poster_path
                  ? IMAGE_BASE_URL + "w500" + movie.poster_path
                  : "https://placehold.co/300x450?text=No+Poster"
              }"
              alt="${movie.title} poster"
            >

            <div class="details-info">

              <h1>${movie.title}</h1>

              <p>
                ${movie.release_date?.slice(0, 4) || "Year unavailable"} |
                ${movie.runtime ? movie.runtime + " minutes" : "Runtime unavailable"}
              </p>

              <p class="movie-overview">
                ${movie.overview || "No overview available."}
              </p>

              <h3>Genres</h3>

              <p>
                ${movie.genres.map(genre => genre.name).join(", ") || "Not available"}
              </p>

              <h3>Ratings</h3>

              <p>TMDB: ${movie.vote_average?.toFixed(1) || "N/A"}/10</p>

              <p>IMDb: ${externalRatings?.imdb || "N/A"}</p>

              <p>Rotten Tomatoes: ${externalRatings?.rottenTomatoes || "N/A"}</p>

              <p>Metacritic: ${externalRatings?.metacritic || "N/A"}</p>

              <h3>Additional Information</h3>

              <p>
                Director: ${director?.name || omdbMovie?.Director || "Not available"}
              </p>

              <p>
                Awards: ${externalRatings?.awards || "Not available"}
              </p>

              <p>
                Box Office: ${externalRatings?.boxOffice || "Not available"}
              </p>

              <button class="watchlist-button" id="add-watchlist">
                ${
                  isInWatchlist(movie.id)
                    ? "Remove from Watchlist"
                    : "Add to Watchlist"
                }
              </button>

            </div>
          </div>
        </section>

        <!-- Movie Cast -->
        <section class="content-section movie-cast-section">

          <div class="section-heading">
            <h2>Cast & Crew</h2>
          </div>

          ${
            castMembers.length
              ? `
                <div class="cast-grid">

                  ${castMembers.map(person => `
                    <article class="cast-card">

                      <img
                        src="${getProfileUrl(person.profile_path)}"
                        alt="${person.name}"
                        loading="lazy"
                      >

                      <h3>${person.name}</h3>

                      <p>${person.character || "Actor"}</p>

                    </article>
                  `).join("")}

                </div>
              `
              : "<p>Cast information is currently unavailable.</p>"
          }

        </section>

        <!-- Movie Trailer -->
        <section class="content-section trailer-section">

          <div class="section-heading">
            <h2>Official Trailer</h2>
          </div>

          ${
            trailer
              ? `
                <div class="trailer-container">

                  <iframe
                    src="https://www.youtube-nocookie.com/embed/${trailer.key}"
                    title="${movie.title} Official Trailer"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen
                    loading="lazy"
                  ></iframe>

                </div>
              `
              : `
                <p>No official trailer is currently available.</p>
              `
          }

        </section>

      </main>
    `;

    // Handle adding and removing movies
    const watchlistButton = document.querySelector("#add-watchlist");

    watchlistButton.addEventListener("click", () => {
      if (isInWatchlist(movie.id)) {
        removeFromWatchlist(movie.id);

        watchlistButton.textContent = "Add to Watchlist";

        alert(`${movie.title} removed from your watchlist.`);
      } else {
        const added = addToWatchlist({
          ...movie,
          media_type: "movie",
        });

        if (added) {
          watchlistButton.textContent = "Remove from Watchlist";

          alert(`${movie.title} added to your watchlist!`);
        }
      }
    });

  } catch (error) {
    console.error("Movie details error:", error);

    app.innerHTML = `
      <div class="error-message">
        <h2>Unable to load movie details</h2>
        <p>${error.message}</p>
        <a href="/">Return Home</a>
      </div>
    `;
  }
}