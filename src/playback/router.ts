import type { PlaybackCandidate } from "../domain/media";

export type PlaybackRoute =
  | { mode: "native"; url: string; mimeType?: string; headers?: Record<string, string> }
  | { mode: "webview"; url: string }
  | { mode: "unavailable"; message: string };

export function routePlayback(candidate: PlaybackCandidate): PlaybackRoute {
  if (candidate.kind === "direct" && candidate.url) {
    return {
      mode: "native",
      url: candidate.url,
      mimeType: candidate.mimeType,
      headers: candidate.headers
    };
  }

  if (candidate.kind === "website" && candidate.url) {
    return { mode: "webview", url: candidate.url };
  }

  return {
    mode: "unavailable",
    message: candidate.reason ?? "This source did not provide a supported playback route."
  };
}
