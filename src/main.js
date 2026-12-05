import HomePage from "./pages/HomePage.mjs";
import MovieDetailsPage from "./pages/MovieDetailsPage.mjs";
import TVDetailsPage from "./pages/TVDetailsPage.mjs";
import WatchlistPage from "./pages/WatchlistPage.mjs";
import SearchPage from "./pages/SearchPage.mjs";

import "./styles/main.css";

// Get URL parameters
const urlParams = new URLSearchParams(window.location.search);

const movieId = urlParams.get("movie");
const tvId = urlParams.get("tv");
const page = urlParams.get("page");

// Display the appropriate page
if (movieId) {
  MovieDetailsPage(movieId);
} else if (tvId) {
  TVDetailsPage(tvId);
} else if (page === "watchlist") {
  WatchlistPage();
} else if (page === "search") {
  SearchPage();
} else {
  HomePage();
}