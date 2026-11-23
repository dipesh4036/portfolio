import { SectionHeading } from "./ui/SectionHeading";
import { Row } from "./ui/Row";
import { Chip } from "./ui/Chip";
import { Note } from "./Note";
import { ReplayTarget } from "./ReplayTarget";

interface ContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel: "NONE" | "FIRST_QUARTILE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "FOURTH_QUARTILE";
}

interface ContributionWeek {
  contributionDays: ContributionDay[];
}

interface CalendarData {
  totalContributions: number;
  weeks: ContributionWeek[];
}

const LEVEL_COLORS = {
  NONE: "rgba(128,128,128,.25)",
  FIRST_QUARTILE: "#0e4429",
  SECOND_QUARTILE: "#006d32",
  THIRD_QUARTILE: "#26a641",
  FOURTH_QUARTILE: "#39d353",
};

async function getGitHubContributions(): Promise<CalendarData | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
          query {
            user(login: "dipesh4036") {
              contributionsCollection {
                contributionCalendar {
                  totalContributions
                  weeks {
                    contributionDays {
                      date
                      contributionCount
                      contributionLevel
                    }
                  }
                }
              }
            }
          }
        `,
      }),
      next: { revalidate: 86400 },
    });

    if (!res.ok) return null;
    const json = await res.json();
    return json?.data?.user?.contributionsCollection?.contributionCalendar || null;
  } catch {
    return null;
  }
}

export async function GithubGraph() {
  const calendar = await getGitHubContributions();

  // Slice last 36 weeks if available
  const weeks = calendar?.weeks ? calendar.weeks.slice(-36) : [];
  const total = calendar?.totalContributions ?? 0;

  return (
    <section id="github" aria-labelledby="github-h">
      <Row
        left={
          <Note
            n="07"
            title="Green squares"
            text="GitHub activity over the last 36 weeks."
            side="left"
            targetY="40px"
          />
        }
      >
        <SectionHeading id="github-h">GitHub Activity</SectionHeading>

        <ReplayTarget id="07" className="mt-8 space-y-4">
          {weeks.length > 0 ? (
            <div
              className="overflow-x-auto pb-2 scrollbar-none"
              role="img"
              aria-label={`${total} contributions in the last 36 weeks on GitHub`}
            >
              <div className="inline-flex gap-[3px]">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.contributionDays.map((day) => (
                      <div
                        key={day.date}
                        className="h-[10px] w-[10px] rounded-[2px]"
                        style={{
                          backgroundColor:
                            LEVEL_COLORS[day.contributionLevel] || LEVEL_COLORS.NONE,
                        }}
                        title={`${day.date}: ${day.contributionCount} contribution${
                          day.contributionCount === 1 ? "" : "s"
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between font-mono text-xs text-dim">
                <span>{total} contributions in the last 36 weeks</span>
                <Chip href="https://github.com/dipesh4036" variant="outline" rel="me">
                  GitHub ↗
                </Chip>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between font-mono text-xs text-dim">
              <span>View open-source activity directly on GitHub.</span>
              <Chip href="https://github.com/dipesh4036" variant="outline" rel="me">
                GitHub ↗
              </Chip>
            </div>
          )}
        </ReplayTarget>
      </Row>
    </section>
  );
}
