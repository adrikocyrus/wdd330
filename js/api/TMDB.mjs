const BASE_URL = '/api/tmdb';
export const IMAGE_BASE_URL = 'https://tmdb.org';

async function fetchFromTMDB(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status}`);
  }
  return await response.json();
}

export async function getTrendingMovies() {
  const data = await fetchFromTMDB('/trending/movie/week');
  return data.results;
}

export async function getTrendingTVShows() {
  const data = await fetchFromTMDB('/trending/tv/week');
  return data.results;
}