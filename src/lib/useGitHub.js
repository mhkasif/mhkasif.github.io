import { useEffect, useState } from "react";
import { GITHUB } from "../data/content";

const CACHE_KEY = "gh-stats-v1";

/**
 * Live numbers from the public GitHub API (repo count, DiskPilot stars).
 * Falls back to the values in content.js if the request fails or is rate-limited.
 */
export default function useGitHub() {
  const [stats, setStats] = useState(GITHUB.fallback);

  useEffect(() => {
    let alive = true;
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached) {
        setStats(cached);
        return undefined;
      }
    } catch {
      /* storage unavailable: just fetch */
    }

    const get = (path) =>
      fetch(`https://api.github.com/${path}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));

    Promise.all([get(`users/${GITHUB.user}`), get(`repos/${GITHUB.user}/DiskPilot`)])
      .then(([user, repo]) => {
        const next = {
          repos: user.public_repos ?? GITHUB.fallback.repos,
          stars: repo.stargazers_count ?? GITHUB.fallback.stars,
          since: user.created_at ? new Date(user.created_at).getFullYear() : GITHUB.fallback.since,
        };
        if (!alive) return;
        setStats(next);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(next));
        } catch {
          /* ignore */
        }
      })
      .catch(() => {});

    return () => {
      alive = false;
    };
  }, []);

  return stats;
}
