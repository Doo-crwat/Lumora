import type { SourceConfig } from "./types";

export class SourceRegistry {
  private sources = new Map<string, SourceConfig>();

  list(): SourceConfig[] {
    return [...this.sources.values()];
  }

  add(source: SourceConfig): void {
    if (this.sources.has(source.id)) throw new Error(`Source already exists: ${source.id}`);
    this.sources.set(source.id, source);
  }

  update(id: string, patch: Partial<Omit<SourceConfig, "id">>): void {
    const current = this.sources.get(id);
    if (!current) throw new Error(`Unknown source: ${id}`);
    this.sources.set(id, { ...current, ...patch, id });
  }

  remove(id: string): void {
    this.sources.delete(id);
  }

  enabled(): SourceConfig[] {
    return this.list().filter((source) => source.enabled);
  }
}
