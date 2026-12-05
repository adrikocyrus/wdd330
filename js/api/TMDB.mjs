// Using TVMaze open API for reliable, instant movie & show discovery without regional blocks
const BASE_URL = 'https://tvmaze.com';
export const IMAGE_BASE_URL = '';

async function fetchFromCatalog(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Catalog API Error: ${response.status}`);
  }
  return await response.json();
}

function normalizeShow(show) {
  return {
    id: show.id,
    title: show.name,
    name: show.name,
    release_date: show.premiered || '',
    first_air_date: show.premiered || '',
    vote_average: show.rating?.average || 7.5,
    poster_path: show.image?.medium || show.image?.original || ''
  };
}

export async function getTrendingMovies() {
  const data = await fetchFromCatalog('/shows?page=0');
  return data.slice(0, 8).map(normalizeShow);
}

export async function getTrendingTVShows() {
  const data = await fetchFromCatalog('/shows?page=1');
  return data.slice(0, 8).map(normalizeShow);
}