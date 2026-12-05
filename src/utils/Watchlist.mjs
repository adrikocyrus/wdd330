const WATCHLIST_KEY = "cinepick-watchlist";

// Get all saved movies and TV shows
export function getWatchlist() {
  try {
    const savedItems = localStorage.getItem(WATCHLIST_KEY);
    return savedItems ? JSON.parse(savedItems) : [];
  } catch (error) {
    console.error("Error retrieving watchlist:", error);
    return [];
  }
}

// Save items to localStorage
function saveWatchlist(items) {
  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(items));
}

// Add a movie or TV show
export function addToWatchlist(item) {
  if (!item || !item.id) {
    throw new Error("A valid movie or TV show is required.");
  }

  const watchlist = getWatchlist();

  const mediaType = item.media_type || "movie";

  const alreadyExists = watchlist.some(
    savedItem =>
      savedItem.id === item.id &&
      (savedItem.media_type || "movie") === mediaType
  );

  if (alreadyExists) {
    return false;
  }

  watchlist.push({
    ...item,
    media_type: mediaType,
  });

  saveWatchlist(watchlist);

  return true;
}

// Remove a movie or TV show
export function removeFromWatchlist(itemId, mediaType = "movie") {
  const watchlist = getWatchlist();

  const updatedWatchlist = watchlist.filter(
    item =>
      !(
        item.id === Number(itemId) &&
        (item.media_type || "movie") === mediaType
      )
  );

  saveWatchlist(updatedWatchlist);
}

// Check whether a movie or TV show is saved
export function isInWatchlist(itemId, mediaType = "movie") {
  return getWatchlist().some(
    item =>
      item.id === Number(itemId) &&
      (item.media_type || "movie") === mediaType
  );
}