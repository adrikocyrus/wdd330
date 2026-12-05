import { getTrendingMovies, getTrendingTV } from "./TMDB.mjs";

async function testTMDB() {
  try {
    const movies = await getTrendingMovies();
    const tvShows = await getTrendingTV();

    console.log("TRENDING MOVIES:", movies);
    console.log("TRENDING TV SHOWS:", tvShows);

    console.log("Movie count:", movies.length);
    console.log("TV show count:", tvShows.length);

  } catch (error) {
    console.error("TMDB TEST FAILED:", error.message);
  }
}

testTMDB();