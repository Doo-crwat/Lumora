import type { MediaItem, PlaybackCandidate } from "../domain/media";

export type SourceKind =
  | "stremio"
  | "aiostreams"
  | "nuvio"
  | "website"
  | "direct"
  | "personal-server";

export type SourceHealth = "unknown" | "checking" | "online" | "offline" | "needs-auth";

export interface SourceConfig {
  id: string;
  name: string;
  kind: SourceKind;
  endpoint: string;
  enabled: boolean;
  health: SourceHealth;
  notes?: string;
}

export interface SourceSearchContext {
  query: string;
  media?: MediaItem;
}

export interface SourceAdapter {
  readonly kind: SourceKind;
  validate(config: SourceConfig): Promise<void>;
  search(config: SourceConfig, context: SourceSearchContext): Promise<PlaybackCandidate[]>;
}
