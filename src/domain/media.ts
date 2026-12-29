export type MediaKind = "movie" | "series" | "anime" | "live";

export interface MediaItem {
  id: string;
  title: string;
  kind: MediaKind;
  year?: number;
  posterUrl?: string;
  backdropUrl?: string;
  overview?: string;
  genres?: string[];
  rating?: number;
}

export type PlaybackKind = "direct" | "website" | "unsupported";

export interface PlaybackCandidate {
  id: string;
  sourceId: string;
  mediaId: string;
  title: string;
  kind: PlaybackKind;
  url?: string;
  mimeType?: string;
  headers?: Record<string, string>;
  reason?: string;
}

export interface SearchResult {
  media: MediaItem;
  candidates: PlaybackCandidate[];
}
