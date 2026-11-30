"use client";

import * as React from "react";
import { Tooltip } from "@base-ui/react/tooltip";
import type {
  ContributionDayData,
  ContributionLevel,
  GitHubActivityData,
} from "@/lib/github";
import { cn } from "@/lib/utils";

const LEVEL_STYLES: Record<ContributionLevel, string> = {
  NONE: "bg-[#eff6ff] border border-[#dbeafe] text-[#1e3a8a] dark:bg-[#0f172a] dark:border-[#1e293b] dark:text-[#94a3b8]",
  FIRST_QUARTILE:
    "bg-[#bfdbfe] text-[#1e3a8a] dark:bg-[#172554] dark:text-[#bfdbfe]",
  SECOND_QUARTILE:
    "bg-[#60a5fa] text-[#0f172a] dark:bg-[#1d4ed8] dark:text-[#eff6ff]",
  THIRD_QUARTILE:
    "bg-[#2563eb] text-white dark:bg-[#3b82f6] dark:text-white",
  FOURTH_QUARTILE:
    "bg-[#1e3a8a] text-white dark:bg-[#93c5fd] dark:text-[#0a0a0a]",
};

const LEGEND_LEVELS: readonly ContributionLevel[] = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function formatDisplayDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, (month ?? 1) - 1, day ?? 1));
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getMonthLabels(
  weeks: ContributionDayData[][]
): Array<{ weekIndex: number; label: string }> {
  const labels: Array<{ weekIndex: number; label: string }> = [];
  let lastMonth = -1;

  weeks.forEach((week, weekIndex) => {
    const firstDay = week[0];
    if (!firstDay) return;
    const monthIndex = Number(firstDay.date.slice(5, 7)) - 1;
    if (monthIndex !== lastMonth && monthIndex >= 0 && monthIndex < 12) {
      // Avoid crowding if the very first partial week changes month immediately
      if (labels.length === 1 && weekIndex <= 2) {
        labels[0] = { weekIndex, label: MONTH_NAMES[monthIndex] };
      } else {
        labels.push({ weekIndex, label: MONTH_NAMES[monthIndex] });
      }
      lastMonth = monthIndex;
    }
  });

  return labels;
}

function DayTooltipContent({ day }: { day: ContributionDayData }) {
  const hasRepos = day.createdRepos.length > 0;

  return (
    <div className="flex flex-col gap-0.5 font-mono text-[11px] leading-snug">
      <span className="font-semibold text-foreground">
        {formatDisplayDate(day.date)}
      </span>
      <span className="text-muted-foreground">
        {day.contributionCount === 0
          ? "No contributions"
          : `${day.contributionCount} contribution${day.contributionCount === 1 ? "" : "s"}`}
      </span>
      {day.commitCount > 0 && (
        <span className="text-muted-foreground">
          {day.commitCount} commit{day.commitCount === 1 ? "" : "s"}
        </span>
      )}
      {day.otherCount > 0 && (
        <span className="text-muted-foreground">
          {day.otherCount} other contribution{day.otherCount === 1 ? "" : "s"}
        </span>
      )}
      {hasRepos && (
        <div className="mt-0.5 border-t border-border pt-0.5 text-foreground">
          {day.createdRepos.map((repo) => (
            <div key={repo.nameWithOwner}>
              💥 Created {repo.name} (click to open)
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function GitHubActivityCalendar({ data }: { data: GitHubActivityData }) {
  const monthLabels = React.useMemo(
    () => getMonthLabels(data.weeks),
    [data.weeks]
  );

  const monthByWeek = React.useMemo(() => {
    const map = new Map<number, string>();
    for (const item of monthLabels) {
      map.set(item.weekIndex, item.label);
    }
    return map;
  }, [monthLabels]);

  return (
    <Tooltip.Provider delay={120}>
      <div className="flex flex-col gap-[20px]">
        {/* Summary Stats */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[12px] text-muted-foreground">
          <span>
            <strong className="font-semibold text-foreground">
              {data.totalContributions.toLocaleString()}
            </strong>{" "}
            contributions
          </span>
          <span>
            <strong className="font-semibold text-foreground">
              {data.totalCommits.toLocaleString()}
            </strong>{" "}
            commits
          </span>
          <span>
            <strong className="font-semibold text-foreground">
              {data.totalRepositoriesCreated}
            </strong>{" "}
            {data.totalRepositoriesCreated === 1 ? "repository" : "repositories"}{" "}
            created
          </span>
        </div>

        {/* Calendar Grid (fits desktop container, horizontally scrollable on smaller screens) */}
        <div className="w-full overflow-x-auto py-0.5">
          <div className="inline-flex min-w-full flex-col gap-1.5">
            {/* Month Labels */}
            <div className="flex w-full justify-between gap-[3px] md:gap-[2px]">
              {data.weeks.map((_, weekIndex) => {
                const label = monthByWeek.get(weekIndex);
                return (
                  <div
                    key={weekIndex}
                    className="relative h-3 w-[11px] shrink-0"
                  >
                    {label && (
                      <span className="absolute top-0 left-0 whitespace-nowrap font-mono text-[10px] leading-none text-muted-foreground">
                        {label}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Weeks x 7 Days */}
            <div className="flex w-full justify-between gap-[3px] md:gap-[2px]">
              {data.weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-[3px]">
                  {week.map((day) => {
                    const hasRepoCreated = day.createdRepos.length > 0;
                    const primaryRepo = day.createdRepos[0];
                    const showCount =
                      !hasRepoCreated && day.contributionCount > 0;

                    const cellClass = cn(
                      "inline-flex size-[11px] shrink-0 items-center justify-center rounded-full font-mono text-[7px] font-medium leading-none tabular-nums select-none transition-transform duration-150 hover:scale-125 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:scale-100",
                      LEVEL_STYLES[day.level],
                      hasRepoCreated && "cursor-pointer"
                    );

                    const cellContent = hasRepoCreated ? (
                      <span className="text-[8px] leading-none">💥</span>
                    ) : showCount ? (
                      <span>
                        {day.contributionCount > 99
                          ? "99"
                          : day.contributionCount}
                      </span>
                    ) : null;

                    return (
                      <Tooltip.Root key={day.date}>
                        <Tooltip.Trigger
                          render={
                            hasRepoCreated && primaryRepo ? (
                              <a
                                href={primaryRepo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${formatDisplayDate(day.date)}: created repository ${primaryRepo.name}, ${day.contributionCount} contributions`}
                                className={cellClass}
                              >
                                {cellContent}
                              </a>
                            ) : (
                              <span
                                tabIndex={0}
                                aria-label={`${formatDisplayDate(day.date)}: ${day.contributionCount} contributions`}
                                className={cellClass}
                              >
                                {cellContent}
                              </span>
                            )
                          }
                        />
                        <Tooltip.Portal>
                          <Tooltip.Positioner
                            side="top"
                            sideOffset={6}
                            className="z-50"
                          >
                            <Tooltip.Popup className="border border-border bg-background px-2.5 py-1.5 shadow-sm">
                              <DayTooltipContent day={day} />
                            </Tooltip.Popup>
                          </Tooltip.Positioner>
                        </Tooltip.Portal>
                      </Tooltip.Root>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
          <span>💥 Repo created</span>
          <div className="flex items-center gap-1.5">
            <span>Less</span>
            <div className="flex items-center gap-[3px]">
              {LEGEND_LEVELS.map((level) => (
                <span
                  key={level}
                  aria-hidden="true"
                  className={cn("inline-block size-[11px] rounded-full", LEVEL_STYLES[level])}
                />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    </Tooltip.Provider>
  );
}
