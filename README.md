# vinayaksaxena.netlify.app

Personal portfolio — React 19 + TypeScript + Vite, deployed on Netlify.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173; /api/leetcode proxies to LEETCODE_API_URL (default http://localhost:3000)
npm run typecheck  # tsc for the app (tsconfig.json) and functions/scripts (tsconfig.node.json)
npm run build      # typecheck + outputs dist/
```

## Where things live

| What | File |
| --- | --- |
| All copy: profile, experience, projects, skills, SaaSLabs diagrams | `src/data.ts` |
| LeetCode stats | served by the [leetcode-sync](https://github.com/Arkhamknight78/Leetcode-Github-CLI) API; `netlify.toml` proxies `/api/leetcode` to it |
| GitHub contributions (optional, needs `GITHUB_TOKEN` env var on Netlify) | `netlify/functions/github-contributions.mts` |
| Offline LeetCode fallback | `src/leetcode-snapshot.json`, written by `leetcode-sync export --out src/leetcode-snapshot.json` |
| API contracts shared by functions and UI | `shared/types.ts` |
| Styles | `src/styles.css` |

Featured projects pull stars / last push live from the GitHub REST API; add a repo by appending to `projects` in `src/data.ts`.

The previous Create React App version is kept in `_legacy/`.
