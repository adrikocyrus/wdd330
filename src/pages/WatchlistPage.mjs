import {
  getWatchlist,
  removeFromWatchlist,
  updateWatchlistCategory,
  WATCHLIST_CATEGORIES
} from "../utils/Watchlist.mjs";

import MovieCard from "../components/MovieCard.mjs";

export default function WatchlistPage() {
  const app = document.querySelector("#app");

  let activeCategory = "Must Watch";

  function renderWatchlist() {
    const allItems = getWatchlist();

    const items = allItems.filter(
      item => item.category === activeCategory
    );

    app.innerHTML = `
      <header class="details-header">
        <a href="/" class="logo">CinePick</a>
        <a href="/" class="back-link">← Back to Home</a>
      </header>

      <main class="watchlist-page">

        <h1>My Watchlist</h1>

        <p>Your saved movies and TV shows, all in one place.</p>

        <div class="watchlist-categories">

          ${WATCHLIST_CATEGORIES.map(category => {
            const count = allItems.filter(
              item => item.category === category
            ).length;

            return `
              <button
                class="category-button ${
                  activeCategory === category ? "active" : ""
                }"
                data-category="${category}"
                type="button"
              >
                ${category} (${count})
              </button>
            `;
          }).join("")}

        </div>

        ${
          items.length === 0
            ? `
              <div class="empty-watchlist">
                <h2>No items in ${activeCategory}</h2>
                <p>
                  Add movies and TV shows to this category
                  to organize your watchlist.
                </p>
                <a href="/?page=search" class="back-link">
                  Discover Movies and TV Shows
                </a>
              </div>
            `
            : `
              <div class="movie-grid">

                ${items.map(item => {
                  const mediaType = item.media_type || "movie";

                  return `
                    <div class="watchlist-item">

                      ${MovieCard(item, mediaType)}

                      <label>
                        Move to category

                        <select
                          class="category-select"
                          data-item-id="${item.id}"
                          data-media-type="${mediaType}"
                        >
                          ${WATCHLIST_CATEGORIES.map(category => `
                            <option
                              value="${category}"
                              ${item.category === category ? "selected" : ""}
                            >
                              ${category}
                            </option>
                          `).join("")}
                        </select>
                      </label>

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

    // Switch between categories
    document.querySelectorAll(".category-button").forEach(button => {
      button.addEventListener("click", () => {
        activeCategory = button.dataset.category;
        renderWatchlist();
      });
    });

    // Move an item to another category
    document.querySelectorAll(".category-select").forEach(select => {
      select.addEventListener("change", () => {
        updateWatchlistCategory(
          select.dataset.itemId,
          select.dataset.mediaType,
          select.value
        );

        renderWatchlist();
      });
    });

    // Remove movies and TV shows
    document.querySelectorAll(".remove-watchlist").forEach(button => {
      button.addEventListener("click", () => {
        removeFromWatchlist(
          button.dataset.itemId,
          button.dataset.mediaType
        );

        renderWatchlist();
      });
    });
  }

  renderWatchlist();
}