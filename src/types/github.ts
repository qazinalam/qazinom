export interface GitHubUserProfile {
  login: string;
  name: string;
  avatarUrl: string;
  htmlUrl: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
  updatedAt: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  openIssuesCount: number;
  topics: string[];
  updatedAt: string;
  pushedAt: string;
  defaultBranch: string;
}

export interface GitHubPublicEvent {
  id: string;
  type: string;
  repoName: string;
  repoUrl: string;
  createdAt: string;
  summary: string;
}

export interface GitHubSnapshotFallback {
  capturedAt: string;
  profile: GitHubUserProfile;
  repositories: GitHubRepository[];
  recentlyUpdated: GitHubRepository[];
  recentEvents: GitHubPublicEvent[];
  languages: Array<{ name: string; count: number }>;
}

export interface GitHubIntegrationResult {
  status: "ok" | "rate-limited" | "error";
  username: string;
  profileUrl: string;
  fetchedAt: string;
  errorMessage?: string;
  rateLimitReset?: string;
  profile: GitHubUserProfile | null;
  repositories: GitHubRepository[];
  recentlyUpdated: GitHubRepository[];
  recentEvents: GitHubPublicEvent[];
  languages: Array<{ name: string; count: number }>;
  fallback?: GitHubSnapshotFallback;
}
