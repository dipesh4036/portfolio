"use cache";

import { cacheLife } from "next/cache";

export type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export interface CreatedRepoInfo {
  name: string;
  nameWithOwner: string;
  url: string;
  isPrivate: boolean;
}

export interface ContributionDayData {
  date: string;
  contributionCount: number;
  commitCount: number;
  otherCount: number;
  level: ContributionLevel;
  createdRepos: CreatedRepoInfo[];
}

export interface GitHubActivityData {
  username: string;
  totalContributions: number;
  totalCommits: number;
  totalRepositoriesCreated: number;
  weeks: ContributionDayData[][];
}

export type GitHubActivityResult =
  | { ok: true; data: GitHubActivityData }
  | { ok: false; error: string };

const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";

const ACTIVITY_QUERY = `
  query GitHubActivity($username: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $username) {
      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        totalRepositoryContributions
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
        commitContributionsByRepository(maxRepositories: 100) {
          contributions(first: 100) {
            nodes {
              occurredAt
              commitCount
            }
          }
        }
        repositoryContributions(first: 100) {
          nodes {
            occurredAt
            repository {
              name
              nameWithOwner
              url
              isPrivate
            }
          }
        }
      }
    }
  }
`;

interface GraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        totalCommitContributions: number;
        totalRepositoryContributions: number;
        contributionCalendar: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: Array<{
              date: string;
              contributionCount: number;
              contributionLevel: ContributionLevel;
            }>;
          }>;
        };
        commitContributionsByRepository: Array<{
          contributions: {
            nodes: Array<{
              occurredAt: string;
              commitCount: number;
            }>;
          };
        }>;
        repositoryContributions: {
          nodes: Array<{
            occurredAt: string;
            repository: CreatedRepoInfo;
          }>;
        };
      };
    } | null;
  };
  errors?: Array<{ message: string }>;
}

export async function fetchGitHubActivity(
  username = "dipesh4036"
): Promise<GitHubActivityResult> {
  cacheLife("hours");

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return {
      ok: false,
      error: "GITHUB_TOKEN is not configured on the server.",
    };
  }

  const to = new Date();
  const from = new Date(to);
  from.setFullYear(from.getFullYear() - 1);

  try {
    const response = await fetch(GITHUB_GRAPHQL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-github-activity",
      },
      body: JSON.stringify({
        query: ACTIVITY_QUERY,
        variables: {
          username,
          from: from.toISOString(),
          to: to.toISOString(),
        },
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        error: `GitHub API returned HTTP ${response.status}.`,
      };
    }

    const json = (await response.json()) as GraphQLResponse;
    if (json.errors && json.errors.length > 0) {
      return {
        ok: false,
        error: json.errors[0]?.message ?? "GitHub GraphQL error.",
      };
    }

    const collection = json.data?.user?.contributionsCollection;
    if (!collection) {
      return {
        ok: false,
        error: `GitHub user "${username}" not found.`,
      };
    }

    const commitsByDate = new Map<string, number>();
    for (const repoEntry of collection.commitContributionsByRepository) {
      for (const node of repoEntry.contributions.nodes) {
        const dayKey = node.occurredAt.slice(0, 10);
        commitsByDate.set(
          dayKey,
          (commitsByDate.get(dayKey) ?? 0) + node.commitCount
        );
      }
    }

    const reposByDate = new Map<string, CreatedRepoInfo[]>();
    for (const node of collection.repositoryContributions.nodes) {
      const dayKey = node.occurredAt.slice(0, 10);
      const existing = reposByDate.get(dayKey) ?? [];
      existing.push(node.repository);
      reposByDate.set(dayKey, existing);
    }

    const weeks: ContributionDayData[][] =
      collection.contributionCalendar.weeks.map((week) =>
        week.contributionDays.map((day) => {
          const commitCount = commitsByDate.get(day.date) ?? 0;
          const createdRepos = reposByDate.get(day.date) ?? [];
          const otherCount = Math.max(0, day.contributionCount - commitCount);
          return {
            date: day.date,
            contributionCount: day.contributionCount,
            commitCount,
            otherCount,
            level: day.contributionLevel,
            createdRepos,
          };
        })
      );

    return {
      ok: true,
      data: {
        username,
        totalContributions: collection.contributionCalendar.totalContributions,
        totalCommits: collection.totalCommitContributions,
        totalRepositoriesCreated: collection.totalRepositoryContributions,
        weeks,
      },
    };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to fetch GitHub activity.",
    };
  }
}
