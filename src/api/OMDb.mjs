const OMDB_BASE_URL = "https://www.omdbapi.com/";

const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;

// Fetch movie information from OMDb
async function fetchOMDb(params) {
  if (!OMDB_API_KEY) {
    throw new Error("OMDb API key is missing. Check your .env file.");
  }

  const queryParams = new URLSearchParams({
    apikey: OMDB_API_KEY,
    ...params,
  });

  const response = await fetch(`${OMDB_BASE_URL}?${queryParams}`);

  if (!response.ok) {
    throw new Error(`OMDb API Error: ${response.status}`);
  }

  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "Movie information not found.");
  }

  return data;
}

// Retrieve movie information using IMDb ID
export async function getMovieRatings(imdbID) {
  if (!imdbID) {
    throw new Error("IMDb ID is required.");
  }

  return await fetchOMDb({
    i: imdbID,
    plot: "full",
  });
}

// Retrieve movie information using its title
export async function searchMovie(title) {
  if (!title) {
    throw new Error("Movie title is required.");
  }

  return await fetchOMDb({
    t: title,
    plot: "full",
  });
}

// Extract ratings from OMDb results
export function getExternalRatings(movie) {
  return {
    imdb: movie.Ratings?.find(
      (rating) => rating.Source === "Internet Movie Database"
    )?.Value || "N/A",

    rottenTomatoes: movie.Ratings?.find(
      (rating) => rating.Source === "Rotten Tomatoes"
    )?.Value || "N/A",

    metacritic: movie.Ratings?.find(
      (rating) => rating.Source === "Metacritic"
    )?.Value || "N/A",

    awards: movie.Awards || "Not available",

    boxOffice: movie.BoxOffice || "Not available",
  };
}