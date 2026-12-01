import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const login = 'MarvelCollin'
const query = `query($login:String!,$after:String){user(login:$login){
  followers{totalCount}
  contributionsCollection{totalCommitContributions restrictedContributionsCount totalPullRequestReviewContributions contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}
  pullRequests(first:1){totalCount}
  openIssues:issues(states:OPEN){totalCount}
  closedIssues:issues(states:CLOSED){totalCount}
  repositoriesContributedTo(first:1,contributionTypes:[COMMIT,ISSUE,PULL_REQUEST,REPOSITORY]){totalCount}
  recent:repositories(ownerAffiliations:OWNER,privacy:PUBLIC,first:3,orderBy:{field:PUSHED_AT,direction:DESC}){nodes{name}}
  repositories(ownerAffiliations:OWNER,privacy:PUBLIC,isFork:false,first:100,after:$after){
    totalCount pageInfo{hasNextPage endCursor} nodes{name stargazerCount}
  }
}}`

async function page(token, after) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `bearer ${token}`, 'content-type': 'application/json', 'user-agent': 'marvelcollin-readme' },
    body: JSON.stringify({ query, variables: { login, after } }),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`GitHub API ${res.status}`)
  const body = await res.json()
  if (body.errors) throw new Error(JSON.stringify(body.errors))
  return body.data.user
}

export async function fetchData(token) {
  if (!token) throw new Error('GitHub token is required')
  const user = await page(token, null)
  const repos = [...user.repositories.nodes]
  let info = user.repositories.pageInfo
  while (info.hasNextPage) {
    const next = await page(token, info.endCursor)
    repos.push(...next.repositories.nodes)
    info = next.repositories.pageInfo
  }
  return {
    contributions: user.contributionsCollection.contributionCalendar.totalContributions,
    repos: user.repositories.totalCount,
    stars: repos.reduce((n, r) => n + r.stargazerCount, 0),
    followers: user.followers.totalCount,
    commits: user.contributionsCollection.totalCommitContributions + user.contributionsCollection.restrictedContributionsCount,
    prs: user.pullRequests.totalCount,
    issues: user.openIssues.totalCount + user.closedIssues.totalCount,
    reviews: user.contributionsCollection.totalPullRequestReviewContributions,
    contributedTo: user.repositoriesContributedTo.totalCount,
    latest: user.recent.nodes.map(n => n.name).find(n => n !== login) ?? null,
    daily: user.contributionsCollection.contributionCalendar.weeks.flatMap(w => w.contributionDays).slice(-31).map(d => [d.date, d.contributionCount]),
    repoStars: Object.fromEntries(repos.map(r => [r.name, r.stargazerCount])),
    updated: new Date().toISOString().slice(0, 10),
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const data = await fetchData(process.env.GH_TOKEN || process.env.GITHUB_TOKEN)
  writeFileSync(join(dirname(fileURLToPath(import.meta.url)), 'data.json'), JSON.stringify(data, null, 2) + '\n')
  console.log(data.contributions, data.repos, data.stars)
}
