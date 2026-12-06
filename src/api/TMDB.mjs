const TMDB_BASE_URL = "https://api.themoviedb.org/3";

const TMDB_TOKEN = import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN;

async function fetchTMDB(endpoint) {
  if (!TMDB_TOKEN) {
    throw new Error("TMDB Read Access Token is missing. Check your .env file.");
  }

  const response = await fetch(`${TMDB_BASE_URL}${endpoint}`, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${TMDB_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status}`);
  }

  return response.json();
}

// Get trending movies
export async function getTrendingMovies() {
  const data = await fetchTMDB("/trending/movie/week?language=en-US");
  return data.results;
}

// Get trending TV shows
export async function getTrendingTV() {
  const data = await fetchTMDB("/trending/tv/week?language=en-US");
  return data.results;
}

// Retrieve detailed movie information
export async function getMovieDetails(movieId) {
  if (!movieId) {
    throw new Error("TMDB movie ID is required.");
  }

  return await fetchTMDB(`/movie/${movieId}?language=en-US`);
}

// Retrieve detailed TV show information
export async function getTVDetails(tvId) {
  if (!tvId) {
    throw new Error("TMDB TV show ID is required.");
  }

  return await fetchTMDB(`/tv/${tvId}?language=en-US`);
}

// Get movie cast and crew
export async function getMovieCredits(movieId) {
  if (!movieId) {
    throw new Error("TMDB movie ID is required.");
  }

  return await fetchTMDB(`/movie/${movieId}/credits?language=en-US`);
}

// Get movie trailers and videos
export async function getMovieVideos(movieId) {
  if (!movieId) {
    throw new Error("TMDB movie ID is required.");
  }

  return await fetchTMDB(`/movie/${movieId}/videos?language=en-US`);
}

// Get TV show cast and crew
export async function getTVCredits(tvId) {
  if (!tvId) {
    throw new Error("TMDB TV show ID is required.");
  }

  return await fetchTMDB(`/tv/${tvId}/credits?language=en-US`);
}

// Get TV show trailers and videos
export async function getTVVideos(tvId) {
  if (!tvId) {
    throw new Error("TMDB TV show ID is required.");
  }

  return await fetchTMDB(`/tv/${tvId}/videos?language=en-US`);
}

// Search for movies
export async function searchMovies(query) {
  if (!query || !query.trim()) {
    return [];
  }

  const encodedQuery = encodeURIComponent(query.trim());

  const data = await fetchTMDB(
    `/search/movie?query=${encodedQuery}&include_adult=false&language=en-US&page=1`
  );

  return data.results;
}

// Search for TV shows
export async function searchTVShows(query) {
  if (!query || !query.trim()) {
    return [];
  }

  const encodedQuery = encodeURIComponent(query.trim());

  const data = await fetchTMDB(
    `/search/tv?query=${encodedQuery}&language=en-US&page=1`
  );

  return data.results;
}

// Get movie poster URL
export function getPosterUrl(posterPath) {
  if (!posterPath) {
    return "https://placehold.co/300x450?text=No+Poster";
  }

  return `https://image.tmdb.org/t/p/w500${posterPath}`;
}

// Get actor profile image URL
export function getProfileUrl(profilePath) {
  if (!profilePath) {
    return "https://placehold.co/150x225?text=No+Image";
  }

  return `https://image.tmdb.org/t/p/w185${profilePath}`;
}

// Get available movie genres
export async function getMovieGenres() {
  const data = await fetchTMDB(
    "/genre/movie/list?language=en-US"
  );

  return data.genres;
}

// Get available TV show genres
export async function getTVGenres() {
  const data = await fetchTMDB(
    "/genre/tv/list?language=en-US"
  );

  return data.genres;
}