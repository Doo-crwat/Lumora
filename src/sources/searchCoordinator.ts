import type { PlaybackCandidate } from "../domain/media";
import type { SourceAdapter, SourceConfig, SourceSearchContext } from "./types";

export class SearchCoordinator {
  constructor(private readonly adapters: Map<string, SourceAdapter>) {}

  async search(sources: SourceConfig[], context: SourceSearchContext): Promise<PlaybackCandidate[]> {
    const active = sources.filter((source) => source.enabled);
    const batches = await Promise.allSettled(
      active.map(async (source) => {
        const adapter = this.adapters.get(source.kind);
        if (!adapter) return [];
        await adapter.validate(source);
        return adapter.search(source, context);
      })
    );

    const results = batches.flatMap((batch) =>
      batch.status === "fulfilled" ? batch.value : []
    );

    const seen = new Set<string>();
    return results.filter((candidate) => {
      const key = `${candidate.sourceId}|${candidate.url ?? candidate.title}`.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
}
