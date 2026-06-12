import { siteConfig } from '@/config/site';

export interface GitHubRepo {
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  isFeatured: boolean;
}

export interface SiteStats {
  projectCount: number;
  repoCount: number;
  totalStars: number;
  articleCount: number;
  yearsExperience: number;
}

interface RawRepo {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
}

/** 构建时从 GitHub API 拉取公开仓库并过滤 */
export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  const username = siteConfig.githubUsername;
  const token = import.meta.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const repos: RawRepo[] = [];
  let page = 1;

  while (page <= 5) {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&page=${page}&sort=updated`,
      { headers },
    );
    if (!res.ok) {
      console.warn(`[github] API ${res.status}, 使用空列表降级`);
      break;
    }
    const batch = (await res.json()) as RawRepo[];
    if (batch.length === 0) break;
    repos.push(...batch);
    page += 1;
  }

  return repos
    .filter(
      (r) =>
        !r.fork &&
        !r.archived &&
        !r.private &&
        !siteConfig.excludeRepos.includes(r.name),
    )
    .map((r) => ({
      name: r.name,
      fullName: r.full_name,
      description: r.description,
      htmlUrl: r.html_url,
      homepage: r.homepage,
      language: r.language,
      topics: r.topics ?? [],
      stars: r.stargazers_count,
      forks: r.forks_count,
      updatedAt: r.updated_at,
      isFeatured: (r.topics ?? []).includes('featured'),
    }))
    .sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      return b.stars - a.stars || b.updatedAt.localeCompare(a.updatedAt);
    });
}

export function buildStats(repos: GitHubRepo[], articleCount: number): SiteStats {
  return {
    projectCount: repos.length,
    repoCount: repos.length,
    totalStars: repos.reduce((sum, r) => sum + r.stars, 0),
    articleCount,
    yearsExperience: siteConfig.yearsExperience,
  };
}
