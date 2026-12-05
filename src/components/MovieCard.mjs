import { getPosterUrl } from "../api/TMDB.mjs";

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

export default function MovieCard(item, type = "movie") {
  const title = item.title || item.name || "Untitled";
  const releaseDate = item.release_date || item.first_air_date || "";
  const year = releaseDate ? releaseDate.slice(0, 4) : "Year unknown";
  const rating = Number(item.vote_average || 0).toFixed(1);
  const poster = getPosterUrl(item.poster_path);

  // Use the correct details URL for movies and TV shows
  const detailsUrl =
    type === "tv"
      ? `/?tv=${encodeURIComponent(item.id)}`
      : `/?movie=${encodeURIComponent(item.id)}`;

  return `
    <article class="movie-card">
      <a
        href="${detailsUrl}"
        class="movie-card-link"
        aria-label="View details for ${escapeHTML(title)}"
      >
        <div class="poster-container">
          <img
            src="${poster}"
            alt="Poster for ${escapeHTML(title)}"
            loading="lazy"
          >

          <span class="rating">
            ★ ${rating}
          </span>
        </div>

        <div class="movie-info">
          <h3>${escapeHTML(title)}</h3>

          <div class="movie-meta">
            <span>${escapeHTML(year)}</span>
            <span>${type === "movie" ? "Movie" : "TV Show"}</span>
          </div>
        </div>
      </a>
    </article>
  `;
}