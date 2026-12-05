import {
  getWatchlist,
  removeFromWatchlist,
} from "../utils/Watchlist.mjs";

import MovieCard from "../components/MovieCard.mjs";

export default function WatchlistPage() {
  const app = document.querySelector("#app");

  function renderWatchlist() {
    const items = getWatchlist();

    app.innerHTML = `
      <header class="details-header">
        <a href="/" class="logo">CinePick</a>
        <a href="/" class="back-link">← Back to Home</a>
      </header>

      <main class="watchlist-page">

        <h1>My Watchlist</h1>

        <p>Your saved movies and TV shows, all in one place.</p>

        ${
          items.length === 0
            ? `
              <div class="empty-watchlist">
                <h2>Your watchlist is empty</h2>
                <p>Discover movies and TV shows and add them to your watchlist.</p>
                <a href="/" class="back-link">Explore Movies</a>
              </div>
            `
            : `
              <div class="movie-grid">
                ${items.map(item => {
                  const mediaType = item.media_type || "movie";

                  return `
                    <div class="watchlist-item">

                      ${MovieCard(item, mediaType)}

                      <button
                        class="remove-watchlist"
                        data-item-id="${item.id}"
                        data-media-type="${mediaType}"
                        type="button"
                      >
                        Remove
                      </button>

                    </div>
                  `;
                }).join("")}
              </div>
            `
        }

      </main>
    `;

    // Handle removing movies and TV shows
    const removeButtons = document.querySelectorAll(".remove-watchlist");

    removeButtons.forEach(button => {
      button.addEventListener("click", () => {
        const itemId = button.dataset.itemId;
        const mediaType = button.dataset.mediaType;

        removeFromWatchlist(itemId, mediaType);

        renderWatchlist();
      });
    });
  }

  renderWatchlist();
}