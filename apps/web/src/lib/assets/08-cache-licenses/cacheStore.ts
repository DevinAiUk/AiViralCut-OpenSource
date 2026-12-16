import type { LicenseManifestItem } from './types';

class CacheStore {
  private cacheKey = 'aiviral_asset_cache_v2';

  public get<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(this.cacheKey + '_' + key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      // Check TTL (7 days)
      if (Date.now() - parsed.timestamp > 7 * 24 * 60 * 60 * 1000) {
        localStorage.removeItem(this.cacheKey + '_' + key);
        return null;
      }
      return parsed.data as T;
    } catch {
      return null;
    }
  }

  public set<T>(key: string, data: T): void {
    try {
      localStorage.setItem(
        this.cacheKey + '_' + key,
        JSON.stringify({ timestamp: Date.now(), data })
      );
    } catch (e) {
      console.warn('Local cache write error:', e);
    }
  }

  public clear(): void {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith(this.cacheKey))
        .forEach((k) => localStorage.removeItem(k));
    } catch {}
  }
}

export const cacheStore = new CacheStore();
