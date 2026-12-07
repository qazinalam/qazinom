import type {
  GitHubIntegrationResult,
  GitHubPublicEvent,
  GitHubRepository,
  GitHubSnapshotFallback,
  GitHubUserProfile,
} from "@/types/github";

const DEFAULT_GITHUB_USERNAME = "qazinalam";

const VERIFIED_QAZINALAM_REPOS: GitHubRepository[] = [
  {
    id: 1486505673,
    name: "qazinalam-portfolio",
    fullName: "qazinalam/qazinalam-portfolio",
    description: null,
    htmlUrl: "https://github.com/qazinalam/qazinalam-portfolio",
    homepage: null,
    language: null,
    stargazersCount: 0,
    forksCount: 0,
    openIssuesCount: 0,
    topics: [],
    updatedAt: "2026-12-07T03:46:30Z",
    pushedAt: "2026-12-07T03:46:30Z",
    defaultBranch: "main",
  },
  {
    id: 818597452,
    name: "qazinalam",
    fullName: "qazinalam/qazinalam",
    description: "Config files for my GitHub profile.",
    htmlUrl: "https://github.com/qazinalam/qazinalam",
    homepage: "https://github.com/qazinalam",
    language: null,
    stargazersCount: 0,
    forksCount: 0,
    openIssuesCount: 0,
    topics: ["config", "github-config"],
    updatedAt: "2026-10-12T09:12:50Z",
    pushedAt: "2026-10-12T09:11:33Z",
    defaultBranch: "main",
  },
  {
    id: 912307954,
    name: "Walmart-Data-Analysis",
    fullName: "qazinalam/Walmart-Data-Analysis",
    description: null,
    htmlUrl: "https://github.com/qazinalam/Walmart-Data-Analysis",
    homepage: null,
    language: "Jupyter Notebook",
    stargazersCount: 0,
    forksCount: 1,
    openIssuesCount: 0,
    topics: [],
    updatedAt: "2025-04-24T07:09:10Z",
    pushedAt: "2025-04-24T07:09:07Z",
    defaultBranch: "main",
  },
  {
    id: 943691342,
    name: "Netflix-Data-Analysis",
    fullName: "qazinalam/Netflix-Data-Analysis",
    description: null,
    htmlUrl: "https://github.com/qazinalam/Netflix-Data-Analysis",
    homepage: null,
    language: null,
    stargazersCount: 0,
    forksCount: 0,
    openIssuesCount: 0,
    topics: [],
    updatedAt: "2025-04-24T06:25:57Z",
    pushedAt: "2025-04-24T06:25:54Z",
    defaultBranch: "main",
  },
  {
    id: 949919493,
    name: "fastAPI",
    fullName: "qazinalam/fastAPI",
    description: null,
    htmlUrl: "https://github.com/qazinalam/fastAPI",
    homepage: null,
    language: "Python",
    stargazersCount: 0,
    forksCount: 0,
    openIssuesCount: 0,
    topics: [],
    updatedAt: "2025-03-17T11:07:22Z",
    pushedAt: "2025-03-17T11:07:19Z",
    defaultBranch: "main",
  },
  {
    id: 885330731,
    name: "Face-Identification-System",
    fullName: "qazinalam/Face-Identification-System",
    description: null,
    htmlUrl: "https://github.com/qazinalam/Face-Identification-System",
    homepage: null,
    language: null,
    stargazersCount: 0,
    forksCount: 0,
    openIssuesCount: 0,
    topics: [],
    updatedAt: "2025-01-05T09:27:57Z",
    pushedAt: "2025-01-05T09:27:53Z",
    defaultBranch: "main",
  },
  {
    id: 820893065,
    name: "Student-Exam-Analysis",
    fullName: "qazinalam/Student-Exam-Analysis",
    description: null,
    htmlUrl: "https://github.com/qazinalam/Student-Exam-Analysis",
    homepage: null,
    language: "HTML",
    stargazersCount: 0,
    forksCount: 0,
    openIssuesCount: 0,
    topics: [],
    updatedAt: "2024-06-28T06:25:08Z",
    pushedAt: "2024-06-28T06:23:45Z",
    defaultBranch: "main",
  },
  {
    id: 725443555,
    name: "Dewali-Sales-Anylasis",
    fullName: "qazinalam/Dewali-Sales-Anylasis",
    description: null,
    htmlUrl: "https://github.com/qazinalam/Dewali-Sales-Anylasis",
    homepage: null,
    language: "Jupyter Notebook",
    stargazersCount: 0,
    forksCount: 0,
    openIssuesCount: 0,
    topics: [],
    updatedAt: "2023-11-30T06:47:47Z",
    pushedAt: "2023-11-30T06:59:45Z",
    defaultBranch: "main",
  },
  {
    id: 721977714,
    name: "Qazi-Noman-Alam",
    fullName: "qazinalam/Qazi-Noman-Alam",
    description: "Config files for my GitHub profile.",
    htmlUrl: "https://github.com/qazinalam/Qazi-Noman-Alam",
    homepage: "https://github.com/qazinalam",
    language: null,
    stargazersCount: 0,
    forksCount: 0,
    openIssuesCount: 0,
    topics: ["config", "github-config"],
    updatedAt: "2023-11-22T07:21:44Z",
    pushedAt: "2023-11-22T07:14:33Z",
    defaultBranch: "main",
  },
];

const VERIFIED_QAZINALAM_FALLBACK: GitHubSnapshotFallback = {
  capturedAt: "2026-12-07",
  profile: {
    login: "qazinalam",
    name: "Qazi Noman Alam",
    avatarUrl: "",
    htmlUrl: "https://github.com/qazinalam",
    bio: null,
    company: null,
    location: "New Delhi",
    blog: null,
    publicRepos: 9,
    followers: 0,
    following: 0,
    createdAt: "2023-11-22T07:12:44Z",
    updatedAt: "2026-12-05T17:09:13Z",
  },
  repositories: VERIFIED_QAZINALAM_REPOS,
  recentlyUpdated: VERIFIED_QAZINALAM_REPOS.slice(0, 6),
  recentEvents: [],
  languages: [
    { name: "Jupyter Notebook", count: 2 },
    { name: "Python", count: 1 },
    { name: "HTML", count: 1 },
  ],
};

function getFallbackForUser(username: string): GitHubSnapshotFallback | undefined {
  return username.toLowerCase() === DEFAULT_GITHUB_USERNAME
    ? VERIFIED_QAZINALAM_FALLBACK
    : undefined;
}

export function getConfiguredGitHubUsername(): string {
  const configured = process.env.GITHUB_USERNAME?.trim();
  return configured && configured.length > 0
    ? configured
    : DEFAULT_GITHUB_USERNAME;
}

function formatEventSummary(rawEvent: Record<string, unknown>): string {
  const type = String(rawEvent.type ?? "PublicEvent");
  const payload = (rawEvent.payload ?? {}) as Record<string, unknown>;

  switch (type) {
    case "PushEvent": {
      const size = typeof payload.size === "number" ? payload.size : null;
      return size !== null
        ? `Pushed ${size} commit${size === 1 ? "" : "s"}`
        : "Pushed commits";
    }
    case "CreateEvent": {
      const refType = payload.ref_type ? String(payload.ref_type) : "resource";
      return `Created ${refType}`;
    }
    case "PullRequestEvent": {
      const action = payload.action ? String(payload.action) : "updated";
      return `Pull request ${action}`;
    }
    case "IssuesEvent": {
      const action = payload.action ? String(payload.action) : "updated";
      return `Issue ${action}`;
    }
    case "WatchEvent":
      return "Starred repository";
    case "ForkEvent":
      return "Forked repository";
    default:
      return type.replace(/Event$/, "");
  }
}

export async function getGitHubIntegrationData(): Promise<GitHubIntegrationResult> {
  const username = getConfiguredGitHubUsername();
  const profileUrl = `https://github.com/${encodeURIComponent(username)}`;
  const fetchedAt = new Date().toISOString();
  const fallback = getFallbackForUser(username);

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "noman-portfolio-nextjs",
  };

  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&type=owner`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=12`,
        {
          headers,
          next: { revalidate: 1800 },
        }
      ),
    ]);

    if (
      userRes.status === 403 ||
      userRes.status === 429 ||
      reposRes.status === 403 ||
      reposRes.status === 429
    ) {
      const resetEpoch =
        userRes.headers.get("x-ratelimit-reset") ||
        reposRes.headers.get("x-ratelimit-reset");
      const rateLimitReset = resetEpoch
        ? new Date(Number(resetEpoch) * 1000).toISOString()
        : undefined;

      return {
        status: "rate-limited",
        username,
        profileUrl,
        fetchedAt,
        rateLimitReset,
        errorMessage:
          "GitHub public API rate limit reached. Configure GITHUB_TOKEN on the server or retry after the rate-limit window resets.",
        profile: null,
        repositories: [],
        recentlyUpdated: [],
        recentEvents: [],
        languages: [],
        fallback,
      };
    }

    if (!userRes.ok || !reposRes.ok) {
      return {
        status: "error",
        username,
        profileUrl,
        fetchedAt,
        errorMessage: `GitHub API returned status ${userRes.ok ? reposRes.status : userRes.status}.`,
        profile: null,
        repositories: [],
        recentlyUpdated: [],
        recentEvents: [],
        languages: [],
        fallback,
      };
    }

    const rawUser = (await userRes.json()) as Record<string, unknown>;
    const rawRepos = (await reposRes.json()) as Array<Record<string, unknown>>;
    const rawEvents = eventsRes.ok
      ? ((await eventsRes.json()) as Array<Record<string, unknown>>)
      : [];

    const profile: GitHubUserProfile = {
      login: String(rawUser.login ?? username),
      name: String(rawUser.name ?? username),
      avatarUrl: String(rawUser.avatar_url ?? ""),
      htmlUrl: String(rawUser.html_url ?? profileUrl),
      bio: rawUser.bio ? String(rawUser.bio) : null,
      company: rawUser.company ? String(rawUser.company) : null,
      location: rawUser.location ? String(rawUser.location) : null,
      blog: rawUser.blog ? String(rawUser.blog) : null,
      publicRepos: Number(rawUser.public_repos ?? 0),
      followers: Number(rawUser.followers ?? 0),
      following: Number(rawUser.following ?? 0),
      createdAt: String(rawUser.created_at ?? ""),
      updatedAt: String(rawUser.updated_at ?? ""),
    };

    const repositories: GitHubRepository[] = rawRepos
      .filter((r) => r.private !== true && r.fork !== true)
      .map((r) => ({
        id: Number(r.id),
        name: String(r.name),
        fullName: String(r.full_name),
        description: r.description ? String(r.description) : null,
        htmlUrl: String(r.html_url),
        homepage: r.homepage ? String(r.homepage) : null,
        language: r.language ? String(r.language) : null,
        stargazersCount: Number(r.stargazers_count ?? 0),
        forksCount: Number(r.forks_count ?? 0),
        openIssuesCount: Number(r.open_issues_count ?? 0),
        topics: Array.isArray(r.topics) ? r.topics.map(String) : [],
        updatedAt: String(r.updated_at ?? ""),
        pushedAt: String(r.pushed_at ?? r.updated_at ?? ""),
        defaultBranch: String(r.default_branch ?? "main"),
      }));

    const recentlyUpdated = [...repositories]
      .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
      .slice(0, 6);

    const recentEvents: GitHubPublicEvent[] = Array.isArray(rawEvents)
      ? rawEvents
          .filter((e) => e.public !== false)
          .slice(0, 8)
          .map((e) => {
            const repo = (e.repo ?? {}) as Record<string, unknown>;
            const repoName = String(repo.name ?? username);
            return {
              id: String(e.id ?? Math.random()),
              type: String(e.type ?? "Event"),
              repoName,
              repoUrl: `https://github.com/${repoName}`,
              createdAt: String(e.created_at ?? ""),
              summary: formatEventSummary(e),
            };
          })
      : [];

    const langMap = new Map<string, number>();
    for (const repo of repositories) {
      if (!repo.language) continue;
      langMap.set(repo.language, (langMap.get(repo.language) ?? 0) + 1);
    }
    const languages = Array.from(langMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    return {
      status: "ok",
      username,
      profileUrl,
      fetchedAt,
      profile,
      repositories,
      recentlyUpdated,
      recentEvents,
      languages,
    };
  } catch {
    return {
      status: "error",
      username,
      profileUrl,
      fetchedAt,
      errorMessage:
        "Live GitHub REST API request could not complete from this runtime environment.",
      profile: null,
      repositories: [],
      recentlyUpdated: [],
      recentEvents: [],
      languages: [],
      fallback,
    };
  }
}
