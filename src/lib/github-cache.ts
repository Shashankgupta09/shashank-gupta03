export interface CachedGitHubDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface CachedGitHubResponse {
  username: string;
  total: number;
  live: boolean;
  contributions: CachedGitHubDay[];
}

const inflight = new Map<string, Promise<CachedGitHubResponse | null>>();

/** Deduplicates /api/github requests across Footer and GitHubActivity within a session. */
export function fetchGitHubActivity(username: string): Promise<CachedGitHubResponse | null> {
  const existing = inflight.get(username);
  if (existing) return existing;

  const promise = fetch(`/api/github?user=${encodeURIComponent(username)}`)
    .then((res) => (res.ok ? (res.json() as Promise<CachedGitHubResponse>) : null))
    .catch(() => null);

  inflight.set(username, promise);
  return promise;
}
