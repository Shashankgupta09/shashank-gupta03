import { NextResponse } from "next/server";

export interface LeetCodeDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

function buildEmptyCalendar(): LeetCodeDay[] {
  const days: LeetCodeDay[] = [];
  const today = new Date("2026-12-18T00:00:00Z");
  for (let i = 363; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    days.push({ date: d.toISOString().slice(0, 10), count: 0, level: 0 });
  }
  return days;
}

function toLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = (searchParams.get("user") || "Shashankgupta003").replace(
    /[^a-zA-Z0-9_-]/g,
    ""
  );

  try {
    const query = `
      query userActivity($username: String!) {
        matchedUser(username: $username) {
          username
          profile {
            ranking
          }
          submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
            }
          }
          userCalendar {
            streak
            totalActiveDays
            submissionCalendar
          }
        }
      }
    `;

    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({ query, variables: { username } }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });

    if (res.ok) {
      const json = (await res.json()) as {
        data?: {
          matchedUser?: {
            profile?: { ranking?: number };
            submitStatsGlobal?: {
              acSubmissionNum?: { difficulty: string; count: number }[];
            };
            userCalendar?: {
              streak?: number;
              totalActiveDays?: number;
              submissionCalendar?: string;
            };
          };
        };
      };

      const user = json.data?.matchedUser;
      if (user) {
        const acList = user.submitStatsGlobal?.acSubmissionNum ?? [];
        const getDiff = (d: string) =>
          acList.find((x) => x.difficulty === d)?.count ?? 0;

        const calendarRaw = user.userCalendar?.submissionCalendar ?? "{}";
        const parsed = JSON.parse(calendarRaw) as Record<string, number>;

        const countByDate = new Map<string, number>();
        for (const [ts, cnt] of Object.entries(parsed)) {
          const iso = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
          countByDate.set(iso, (countByDate.get(iso) ?? 0) + Number(cnt));
        }

        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);
        const days: LeetCodeDay[] = [];
        let totalSubmissions = 0;

        for (let i = 363; i >= 0; i--) {
          const d = new Date(today);
          d.setUTCDate(today.getUTCDate() - i);
          const iso = d.toISOString().slice(0, 10);
          const count = countByDate.get(iso) ?? 0;
          totalSubmissions += count;
          days.push({ date: iso, count, level: toLevel(count) });
        }

        return NextResponse.json({
          username,
          live: true,
          ranking: user.profile?.ranking ?? null,
          streak: user.userCalendar?.streak ?? 0,
          totalActiveDays: user.userCalendar?.totalActiveDays ?? 0,
          totalSubmissions,
          solved: {
            all: getDiff("All"),
            easy: getDiff("Easy"),
            medium: getDiff("Medium"),
            hard: getDiff("Hard"),
          },
          contributions: days,
        });
      }
    }
  } catch {
    // Fallback cleanly when offline or GraphQL endpoint unreachable
  }

  return NextResponse.json({
    username,
    live: false,
    ranking: null,
    streak: null,
    totalActiveDays: null,
    totalSubmissions: 0,
    solved: null,
    contributions: buildEmptyCalendar(),
  });
}
