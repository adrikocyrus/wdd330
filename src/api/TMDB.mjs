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

// Get movie poster URL
export function getPosterUrl(posterPath) {
  if (!posterPath) {
    return "https://placehold.co/300x450?text=No+Poster";
  }

  return `https://image.tmdb.org/t/p/w500${posterPath}`;
}