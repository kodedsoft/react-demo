// --- TYPE DEFINITIONS for Jikan API responses ---

export interface Anime {
  mal_id: number;
  url: string;
  images: {
    jpg: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
  };
  title: string;
  title_english: string | null;
  score: number | null;
  synopsis: string | null;
}

export interface AnimeGenre {
  mal_id: number;
  type: string;
  name: string;
  url: string;
}

export interface AnimeProducer {
  mal_id: number;
  type: string;
  name: string;
  url: string;
}

export interface AnimeFull extends Anime {
  rank: number | null;
  popularity: number;
  year: number | null;
  type: string;
  source: string;
  episodes: number | null;
  status: string;
  airing: boolean;
  aired: {
    from: string | null;
    to: string | null;
    string: string;
  };
  duration: string;
  rating: string;
  scored_by: number;
  members: number;
  favorites: number;
  background: string | null;
  season: string | null;
  trailer: {
    youtube_id: string | null;
    url: string | null;
    embed_url: string | null;
  };
  genres: AnimeGenre[];
  themes: AnimeGenre[];
  demographics: AnimeGenre[];
  producers: AnimeProducer[];
  studios: AnimeProducer[];
}

interface JikanSearchResponse {
  data: Anime[];
}

interface JikanDetailResponse {
  data: AnimeFull;
}

const API_BASE_URL = "https://api.jikan.moe/v4";

// Simple rate-limiting mechanism to avoid spamming the API
let lastRequestTime = 0;
const requestDelay = 500; // 0.5 seconds between requests

const rateLimitedFetch = async (url: string) => {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;

  if (timeSinceLastRequest < requestDelay) {
    await new Promise(resolve => setTimeout(resolve, requestDelay - timeSinceLastRequest));
  }
  
  lastRequestTime = Date.now();
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Jikan API Error: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
};

/**
 * Searches for anime based on a query string.
 * @param query The search term.
 * @returns A promise that resolves to an array of Anime objects.
 */
export const searchAnime = async (query: string): Promise<Anime[]> => {
  if (!query) return [];
  try {
    const response: JikanSearchResponse = await rateLimitedFetch(
      `${API_BASE_URL}/anime?q=${encodeURIComponent(query)}&sfw=true&limit=18`
    );
    return response.data || [];
  } catch (error) {
    console.error("Failed to search anime:", error);
    throw error;
  }
};

/**
 * Fetches detailed information for a specific anime by its MAL ID.
 * @param id The MyAnimeList ID of the anime.
 * @returns A promise that resolves to a full Anime object with details.
 */
export const getAnimeById = async (id: string): Promise<AnimeFull> => {
  try {
    const response: JikanDetailResponse = await rateLimitedFetch(
      `${API_BASE_URL}/anime/${id}/full`
    );
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch anime with ID ${id}:`, error);
    throw error;
  }
};