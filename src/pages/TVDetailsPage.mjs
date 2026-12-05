import {
  getTVDetails,
  getTVCredits,
  getTVVideos,
  getPosterUrl,
  getProfileUrl,
} from "../api/TMDB.mjs";

import {
  addToWatchlist,
  removeFromWatchlist,
  isInWatchlist,
} from "../utils/Watchlist.mjs";

// Display TV show details
export default async function TVDetailsPage(tvId) {
  const app = document.querySelector("#app");

  // Display loading message
  app.innerHTML = `
    <div class="loading">
      <p>Loading TV show details...</p>
    </div>
  `;

  try {
    // Get TV show information
    const show = await getTVDetails(tvId);

    // Get TV show credits and videos
    let credits = { cast: [], crew: [] };
    let videos = { results: [] };

    const [creditsResult, videosResult] = await Promise.allSettled([
      getTVCredits(tvId),
      getTVVideos(tvId),
    ]);

    if (creditsResult.status === "fulfilled") {
      credits = creditsResult.value;
    } else {
      console.error("TV credits unavailable:", creditsResult.reason);
    }

    if (videosResult.status === "fulfilled") {
      videos = videosResult.value;
    } else {
      console.error("TV videos unavailable:", videosResult.reason);
    }

    // Get TV show information
    const title = show.name || "Untitled";
    const poster = getPosterUrl(show.poster_path);

    const backdrop = show.backdrop_path
      ? `https://image.tmdb.org/t/p/original${show.backdrop_path}`
      : "";

    const firstAirDate = show.first_air_date || "Unknown";
    const lastAirDate = show.last_air_date || "Unknown";

    const rating = show.vote_average
      ? show.vote_average.toFixed(1)
      : "N/A";

    const runtime = show.episode_run_time?.length
      ? `${show.episode_run_time[0]} minutes per episode`
      : "Not available";

    const genres = show.genres?.length
      ? show.genres.map(genre => genre.name).join(", ")
      : "Not available";

    const networks = show.networks?.length
      ? show.networks.map(network => network.name).join(", ")
      : "Not available";

    const seasons = show.number_of_seasons || 0;
    const episodes = show.number_of_episodes || 0;

    // Get TV show creators
    const creators = show.created_by?.length
      ? show.created_by.map(person => person.name).join(", ")
      : "Not available";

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

    // Display TV show details
    app.innerHTML = `
      <header class="details-header">
        <a href="/" class="logo">CinePick</a>
        <a href="/" class="back-link">← Back to Home</a>
      </header>

      <main>

        <section class="tv-details-page">

          ${
            backdrop
              ? `
                <div
                  class="tv-backdrop"
                  style="background-image: url('${backdrop}')"
                ></div>
              `
              : ""
          }

          <section class="tv-details-content">

            <div class="tv-poster">
              <img
                src="${poster}"
                alt="Poster for ${title}"
              >
            </div>

            <div class="tv-information">

              <h1>${title}</h1>

              <p class="tv-rating">
                ★ ${rating} / 10
              </p>

              <button
                id="watchlist-button"
                class="watchlist-button"
                type="button"
              >
                ${
                  isInWatchlist(tvId, "tv")
                    ? "Remove from Watchlist"
                    : "Add to Watchlist"
                }
              </button>

              <p>
                <strong>First Air Date:</strong>
                ${firstAirDate}
              </p>

              <p>
                <strong>Last Air Date:</strong>
                ${lastAirDate}
              </p>

              <p>
                <strong>Status:</strong>
                ${show.status || "Not available"}
              </p>

              <p>
                <strong>Creators:</strong>
                ${creators}
              </p>

              <p>
                <strong>Genres:</strong>
                ${genres}
              </p>

              <p>
                <strong>Seasons:</strong>
                ${seasons}
              </p>

              <p>
                <strong>Total Episodes:</strong>
                ${episodes}
              </p>

              <p>
                <strong>Episode Runtime:</strong>
                ${runtime}
              </p>

              <p>
                <strong>Networks:</strong>
                ${networks}
              </p>

              <h2>Overview</h2>

              <p>
                ${show.overview || "No description available."}
              </p>

            </div>

          </section>

        </section>

        <!-- TV Show Cast -->
        <section class="content-section tv-cast-section">

          <div class="section-heading">
            <h2>Cast Members</h2>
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

        <!-- TV Show Trailer -->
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
                    title="${title} Official Trailer"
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

    // Handle adding and removing TV shows
    const watchlistButton = document.querySelector("#watchlist-button");

    watchlistButton.addEventListener("click", () => {
      if (isInWatchlist(tvId, "tv")) {
        removeFromWatchlist(tvId, "tv");

        watchlistButton.textContent = "Add to Watchlist";

        alert("TV show removed from your watchlist.");
      } else {
        addToWatchlist({
          ...show,
          media_type: "tv",
        });

        watchlistButton.textContent = "Remove from Watchlist";

        alert("TV show added to your watchlist.");
      }
    });

  } catch (error) {
    console.error("TV details error:", error);

    app.innerHTML = `
      <header class="details-header">
        <a href="/" class="logo">CinePick</a>
        <a href="/" class="back-link">← Back to Home</a>
      </header>

      <div class="error-message">
        <h2>Unable to load TV show details</h2>
        <p>Please try again later.</p>
        <a href="/">Return Home</a>
      </div>
    `;
  }
}