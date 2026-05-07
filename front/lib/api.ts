export interface SpotifyImage {
  url: string;
  width?: number;
  height?: number;
}

export interface SpotifyExternalUrls {
  spotify: string;
}

export interface SpotifyArtistSimplified {
  id: string;
  name: string;
}

export interface SpotifyAlbumSimplified {
  id: string;
  name: string;
  release_date: string;
  images: SpotifyImage[];
}

export interface SpotifyTrack {
  id: string;
  name: string;
  duration_ms: number;
  popularity: number;
  explicit: boolean;
  preview_url?: string;
  external_urls: SpotifyExternalUrls;
  artists: SpotifyArtistSimplified[];
  album: SpotifyAlbumSimplified;
}

export interface SpotifyArtist {
  id: string;
  name: string;
  popularity: number;
  genres: string[];
  followers: { total: number };
  images: SpotifyImage[];
  external_urls: SpotifyExternalUrls;
}

export interface SpotifyAlbum {
  id: string;
  name: string;
  album_type: string;
  release_date: string;
  total_tracks: number;
  images: SpotifyImage[];
  artists: SpotifyArtistSimplified[];
  external_urls: SpotifyExternalUrls;
}

export interface SpotifyPaginated<T> {
  total: number;
  limit: number;
  offset: number;
  next?: string;
  previous?: string;
  items: T[];
}

export interface SpotifySearchResult {
  tracks?: SpotifyPaginated<SpotifyTrack>;
  artists?: SpotifyPaginated<SpotifyArtist>;
  albums?: SpotifyPaginated<SpotifyAlbum>;
}

export interface SpotifyPlaylistTrackItem {
  added_at: string;
  track: SpotifyTrack | null;
}

export interface SpotifyPlaylist {
  id: string;
  name: string;
  description?: string;
  images: SpotifyImage[];
  external_urls: SpotifyExternalUrls;
  tracks: {
    total: number;
    items: SpotifyPlaylistTrackItem[];
  };
}

export async function search(
  query: string,
  types = 'track,artist,album',
  limit = 10
): Promise<SpotifySearchResult> {
  const params = new URLSearchParams({ query, types, limit: String(limit) });
  const res = await fetch(`/api/search?${params}`);
  if (!res.ok) throw new Error('Search failed');
  return res.json();
}

export async function getArtist(id: string): Promise<SpotifyArtist> {
  const res = await fetch(`/api/artist?id=${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error('Artist not found');
  return res.json();
}

export async function getArtistAlbums(id: string): Promise<SpotifyPaginated<SpotifyAlbum>> {
  const res = await fetch(`/api/artist-albums?id=${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error('Failed to fetch albums');
  return res.json();
}

export async function getAlbumTracks(id: string): Promise<SpotifyPaginated<SpotifyTrack>> {
  const res = await fetch(`/api/album-tracks?id=${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error('Failed to fetch tracks');
  return res.json();
}

export async function getPlaylist(id: string): Promise<SpotifyPlaylist> {
  const res = await fetch(`/api/playlist?id=${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error('Playlist not found');
  return res.json();
}

export function extractPlaylistId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[A-Za-z0-9]{15,30}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/playlist\/([A-Za-z0-9]+)/);
  return match?.[1] ?? null;
}
