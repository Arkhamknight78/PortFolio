import { useEffect, useState } from 'react'
import { profile } from '../data'
import type { GitHubContributions, GitHubRepo, LeetCodeStats } from '../../shared/types'
import leetcodeSnapshot from '../leetcode-snapshot.json'

export interface ApiState<T> {
  data: T
  /** true once live data has replaced the fallback */
  live: boolean
}

const cache = new Map<string, ApiState<unknown>>()

function useFetch<T>(url: string, fallback: T): ApiState<T> {
  const [state, setState] = useState<ApiState<T>>(
    () => (cache.get(url) as ApiState<T> | undefined) ?? { data: fallback, live: false },
  )

  useEffect(() => {
    if (cache.has(url)) return
    let cancelled = false
    fetch(url)
      .then((r): Promise<T | null> => {
        if (r.status === 204) return Promise.resolve(null)
        return r.ok ? (r.json() as Promise<T>) : Promise.reject(new Error(`HTTP ${r.status}`))
      })
      .then((data) => {
        const next: ApiState<T> = data ? { data, live: true } : { data: fallback, live: false }
        cache.set(url, next)
        if (!cancelled) setState(next)
      })
      .catch(() => {
        // Keep showing the fallback; the UI marks it as not live.
      })
    return () => {
      cancelled = true
    }
  }, [url, fallback])

  return state
}

const NO_REPOS: GitHubRepo[] = []
const snapshot = leetcodeSnapshot as LeetCodeStats

export const useGithubRepos = () =>
  useFetch<GitHubRepo[]>(`https://api.github.com/users/${profile.github}/repos?per_page=100&sort=pushed`, NO_REPOS)

export const useLeetcode = () => useFetch<LeetCodeStats>('/api/leetcode', snapshot)

export const useGithubContributions = () => useFetch<GitHubContributions | null>('/api/github-contributions', null)

export const timeAgo = (iso: string): string => {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000)
  if (days < 1) return 'today'
  if (days < 30) return `${days}d ago`
  if (days < 365) return `${Math.floor(days / 30)}mo ago`
  return `${Math.floor(days / 365)}y ago`
}
