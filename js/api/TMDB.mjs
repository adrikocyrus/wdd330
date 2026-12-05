const API_KEY = 'bab5cdade4d80c5fa375304586194a35';
const BASE_URL = 'https://themoviedb.org';
export const IMAGE_BASE_URL = 'https://tmdb.org';

async function fetchFromTMDB(endpoint) {
  const directUrl = `${BASE_URL}${endpoint}?api_key=${API_KEY}`;

  try {
    // 1. Try direct TMDB connection first (works on Render & unblocked networks)
    const response = await fetch(directUrl);
    if (!response.ok) throw new Error(`TMDB API Error: ${response.status}`);
    return await response.json();
  } catch (err) {
    // 2. Fallback proxy if local ISP blocks api.themoviedb.org
    const proxyUrl = `https://allorigins.win{encodeURIComponent(directUrl)}`;
    const proxyResponse = await fetch(proxyUrl);
    if (!proxyResponse.ok) throw new Error(`Proxy Error: ${proxyResponse.status}`);
    return await proxyResponse.json();
  }
}

export async function getTrendingMovies() {
  const data = await fetchFromTMDB('/trending/movie/week');
  return data.results;
}

export async function getTrendingTVShows() {
  const data = await fetchFromTMDB('/trending/tv/week');
  return data.results;
}