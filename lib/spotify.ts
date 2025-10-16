// Spotify API Client for Scholarly

const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';
const SPOTIFY_API_BASE = 'https://api.spotify.com/v1';

let cachedAccessToken: { token: string; expiresAt: number } | null = null;

/**
 * Get Spotify access token using Client Credentials flow
 * This allows server-side API calls without user authentication
 */
async function getAccessToken(): Promise<string> {
  // Check if we have a valid cached token
  if (cachedAccessToken && cachedAccessToken.expiresAt > Date.now()) {
    return cachedAccessToken.token;
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error('Spotify credentials not configured. Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to .env.local');
  }

  const response = await fetch(SPOTIFY_TOKEN_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
    },
    body: 'grant_type=client_credentials',
  });

  if (!response.ok) {
    throw new Error(`Failed to get Spotify access token: ${response.statusText}`);
  }

  const data = await response.json();

  // Cache the token (expires in 1 hour, we'll cache for 55 minutes to be safe)
  cachedAccessToken = {
    token: data.access_token,
    expiresAt: Date.now() + 55 * 60 * 1000,
  };

  return data.access_token;
}

/**
 * Get details about a Spotify playlist
 */
export async function getPlaylistDetails(playlistId: string) {
  const token = await getAccessToken();

  const response = await fetch(`${SPOTIFY_API_BASE}/playlists/${playlistId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch playlist: ${response.statusText}`);
  }

  const data = await response.json();

  return {
    id: data.id,
    name: data.name,
    description: data.description,
    images: data.images,
    tracks: {
      total: data.tracks.total,
      items: data.tracks.items.map((item: any) => ({
        name: item.track.name,
        artists: item.track.artists.map((a: any) => a.name).join(', '),
        duration_ms: item.track.duration_ms,
        preview_url: item.track.preview_url,
      })),
    },
    externalUrl: data.external_urls.spotify,
  };
}

/**
 * Search for study/focus playlists on Spotify
 */
export async function searchPlaylists(query: string, limit: number = 20) {
  const token = await getAccessToken();

  const params = new URLSearchParams({
    q: query,
    type: 'playlist',
    limit: limit.toString(),
  });

  const response = await fetch(`${SPOTIFY_API_BASE}/search?${params}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to search playlists: ${response.statusText}`);
  }

  const data = await response.json();

  return data.playlists.items.map((playlist: any) => ({
    id: playlist.id,
    name: playlist.name,
    description: playlist.description,
    images: playlist.images,
    tracksTotal: playlist.tracks.total,
    externalUrl: playlist.external_urls.spotify,
    owner: playlist.owner.display_name,
  }));
}

/**
 * Get multiple playlists at once
 */
export async function getMultiplePlaylists(playlistIds: string[]) {
  const token = await getAccessToken();

  const params = new URLSearchParams({
    ids: playlistIds.join(','),
  });

  const response = await fetch(`${SPOTIFY_API_BASE}/playlists?${params}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch playlists: ${response.statusText}`);
  }

  const data = await response.json();

  return data.playlists.map((playlist: any) => ({
    id: playlist.id,
    name: playlist.name,
    description: playlist.description,
    images: playlist.images,
    tracksTotal: playlist.tracks.total,
    externalUrl: playlist.external_urls.spotify,
  }));
}

/**
 * Get recommendations based on seed genres
 */
export async function getRecommendations(genres: string[], limit: number = 10) {
  const token = await getAccessToken();

  const params = new URLSearchParams({
    seed_genres: genres.join(','),
    limit: limit.toString(),
    target_energy: '0.5', // Medium energy for studying
    target_valence: '0.5', // Neutral mood
    target_instrumentalness: '0.8', // Prefer instrumental
  });

  const response = await fetch(`${SPOTIFY_API_BASE}/recommendations?${params}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to get recommendations: ${response.statusText}`);
  }

  const data = await response.json();

  return data.tracks.map((track: any) => ({
    id: track.id,
    name: track.name,
    artists: track.artists.map((a: any) => a.name).join(', '),
    album: track.album.name,
    duration_ms: track.duration_ms,
    preview_url: track.preview_url,
    externalUrl: track.external_urls.spotify,
  }));
}

/**
 * Extract playlist ID from Spotify URL
 */
export function extractPlaylistId(url: string): string | null {
  const match = url.match(/playlist\/([a-zA-Z0-9]+)/);
  return match ? match[1] : null;
}

/**
 * Format duration from milliseconds to readable string
 */
export function formatDuration(ms: number): string {
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}
