// Contracts shared by the Netlify Functions (producers) and the React app (consumer).

export type Difficulty = 'all' | 'easy' | 'medium' | 'hard'
export type DifficultyCounts = Record<Difficulty, number>

export interface NamedCount {
  name: string
  solved: number
}

export interface LeetCodeStats {
  username: string
  solved: DifficultyCounts
  total: DifficultyCounts
  ranking: number
  streak: number
  activeDays: number
  /** unix-seconds (as string) -> submissions that day */
  calendar: Record<string, number>
  languages: NamedCount[]
  topTags: NamedCount[]
  fetchedAt: string | null
}

export interface GitHubContributions {
  total: number
}

export interface ApiError {
  error: string
}

/** Subset of the GitHub REST `GET /users/:user/repos` item we rely on. */
export interface GitHubRepo {
  id: number
  name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  pushed_at: string
  fork: boolean
}
