import { NextResponse } from "next/server";

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

function buildFallbackDays(): GitHubContributionDay[] {
  const days: GitHubContributionDay[] = [];
  const today = new Date("2026-12-17T00:00:00Z");
  const totalDays = 52 * 7;

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    const iso = d.toISOString().slice(0, 10);
    // Deterministic seeded wave for offline fallback
    const seed = (i * 37 + 13) % 23;
    let count = 0;
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    if (seed > 18) {
      count = 6;
      level = 4;
    } else if (seed > 14) {
      count = 4;
      level = 3;
    } else if (seed > 10) {
      count = 2;
      level = 2;
    } else if (seed > 7) {
      count = 1;
      level = 1;
    }
    days.push({ date: iso, count, level });
  }
  return days;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = (searchParams.get("user") || "Shashankgupta09").replace(/[^a-zA-Z0-9-]/g, "");

  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4500),
      }
    );

    if (res.ok) {
      const json = (await res.json()) as {
        total?: { lastYear?: number };
        contributions?: GitHubContributionDay[];
      };

      if (Array.isArray(json.contributions) && json.contributions.length > 0) {
        const recent = json.contributions.slice(-364);
        const total =
          typeof json.total?.lastYear === "number"
            ? json.total.lastYear
            : recent.reduce((acc, d) => acc + d.count, 0);

        return NextResponse.json({
          username,
          total,
          live: true,
          contributions: recent,
        });
      }
    }
  } catch {
    // Fallback cleanly when offline or external API is unreachable
  }

  const fallback = buildFallbackDays();
  return NextResponse.json({
    username,
    total: fallback.reduce((acc, d) => acc + d.count, 0),
    live: false,
    contributions: fallback,
  });
}
