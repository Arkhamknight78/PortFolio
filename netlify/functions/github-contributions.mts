// Netlify Function: total GitHub contributions over the last year.
// Needs a GITHUB_TOKEN env var (a fine-grained token with no extra scopes is enough).
// Without it the endpoint returns 204 and the UI hides the metric.
import type { Config } from '@netlify/functions'
import type { ApiError, GitHubContributions } from '../../shared/types.ts'

const USERNAME = 'Arkhamknight78'

interface ContributionsResponse {
  data?: {
    user: { contributionsCollection: { contributionCalendar: { totalContributions: number } } } | null
  }
}

export default async (): Promise<Response> => {
  const token = process.env.GITHUB_TOKEN
  if (!token) return new Response(null, { status: 204 })

  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `query($u: String!) { user(login: $u) { contributionsCollection {
          contributionCalendar { totalContributions } } } }`,
        variables: { u: USERNAME },
      }),
    })
    const { data } = (await res.json()) as ContributionsResponse
    const total = data?.user?.contributionsCollection.contributionCalendar.totalContributions
    if (typeof total !== 'number') throw new Error('Unexpected GitHub response')

    const body: GitHubContributions = { total }
    return Response.json(body, {
      headers: { 'Netlify-CDN-Cache-Control': 'public, s-maxage=21600, stale-while-revalidate=86400' },
    })
  } catch (err) {
    const body: ApiError = { error: err instanceof Error ? err.message : String(err) }
    return Response.json(body, { status: 502 })
  }
}

export const config: Config = { path: '/api/github-contributions' }
