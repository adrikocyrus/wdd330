const WATCHLIST_KEY = "cinepick-watchlist";

// Available watchlist categories
export const WATCHLIST_CATEGORIES = [
  "Must Watch",
  "Weekend",
  "Watched"
];

// Get all saved movies and TV shows
export function getWatchlist() {
  try {
    const savedItems = localStorage.getItem(WATCHLIST_KEY);

    if (!savedItems) {
      return [];
    }

    const items = JSON.parse(savedItems);

    // Give existing items a default category
    return items.map(item => ({
      ...item,
      category: item.category || "Must Watch"
    }));

  } catch (error) {
    console.error("Error retrieving watchlist:", error);
    return [];
  }
}

// Save items to localStorage
function saveWatchlist(items) {
  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Error saving watchlist:", error);
  }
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
      Number(savedItem.id) === Number(item.id) &&
      (savedItem.media_type || "movie") === mediaType
  );

  if (alreadyExists) {
    return false;
  }

  watchlist.push({
    ...item,
    media_type: mediaType,
    category: item.category || "Must Watch"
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
        Number(item.id) === Number(itemId) &&
        (item.media_type || "movie") === mediaType
      )
  );

  saveWatchlist(updatedWatchlist);
}

// Check whether a movie or TV show is saved
export function isInWatchlist(itemId, mediaType = "movie") {
  return getWatchlist().some(
    item =>
      Number(item.id) === Number(itemId) &&
      (item.media_type || "movie") === mediaType
  );
}

// Change the category of a saved movie or TV show
export function updateWatchlistCategory(
  itemId,
  mediaType,
  newCategory
) {
  if (!WATCHLIST_CATEGORIES.includes(newCategory)) {
    throw new Error("Invalid watchlist category.");
  }

  const watchlist = getWatchlist();

  const itemIndex = watchlist.findIndex(
    item =>
      Number(item.id) === Number(itemId) &&
      (item.media_type || "movie") === mediaType
  );

  if (itemIndex === -1) {
    return false;
  }

  watchlist[itemIndex].category = newCategory;

  saveWatchlist(watchlist);

  return true;
}

// Get movies and TV shows belonging to a category
export function getWatchlistByCategory(category) {
  if (!WATCHLIST_CATEGORIES.includes(category)) {
    return [];
  }

  return getWatchlist().filter(
    item => item.category === category
  );
}