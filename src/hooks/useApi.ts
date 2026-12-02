import { useEffect, useState } from 'react'
import { profile } from '../data'
import type { GitHubRepo, LeetCodeStats } from '../../shared/types'
import leetcodeSnapshot from '../leetcode-snapshot.json'

export interface ApiState<T> {
  data: T
  /** true once live data has replaced the fallback */
  live: boolean
}

// One request per URL for the whole page: components that mount together share
// the in-flight promise, and later ones read the finished result synchronously.
const requests = new Map<string, Promise<unknown>>()
const results = new Map<string, unknown>()

function load(url: string): Promise<unknown> {
  let request = requests.get(url)
  if (!request) {
    request = fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: unknown) => {
        results.set(url, data)
        return data
      })
    // A failed request is forgotten, so a later mount can try again.
    request.catch(() => requests.delete(url))
    requests.set(url, request)
  }
  return request
}

/**
 * Shows `fallback` straight away, then swaps in the live response once it
 * arrives. On any error the fallback stays and `live` stays false.
 */
function useFetch<T>(url: string, fallback: T): ApiState<T> {
  const [state, setState] = useState<ApiState<T>>(() =>
    results.has(url) ? { data: results.get(url) as T, live: true } : { data: fallback, live: false },
  )

  useEffect(() => {
    if (state.live) return
    let cancelled = false
    load(url)
      .then((data) => {
        if (!cancelled) setState({ data: data as T, live: true })
      })
      .catch(() => {
        // Keep showing the fallback; the UI marks it as not live.
      })
    return () => {
      cancelled = true
    }
  }, [url, state.live])

  return state
}

const NO_REPOS: GitHubRepo[] = []
const snapshot = leetcodeSnapshot as LeetCodeStats

export const useGithubRepos = () =>
  useFetch<GitHubRepo[]>(`https://api.github.com/users/${profile.github}/repos?per_page=100&sort=pushed`, NO_REPOS)

export const useLeetcode = () => useFetch<LeetCodeStats>('/api/leetcode', snapshot)

export const timeAgo = (iso: string): string => {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000)
  if (days < 1) return 'today'
  if (days < 30) return `${days}d ago`
  if (days < 365) return `${Math.floor(days / 30)}mo ago`
  return `${Math.floor(days / 365)}y ago`
}
