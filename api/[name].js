import { readFileSync } from 'node:fs'
import { render, LIVE } from '../gen/render.mjs'
import { fetchData } from '../gen/fetch.mjs'

const fallback = JSON.parse(readFileSync(new URL('../gen/data.json', import.meta.url), 'utf8'))

const TTL = 10 * 60 * 1000
let cached = null

async function liveData() {
  if (cached && Date.now() - cached.at < TTL) return cached
  try {
    cached = { data: await fetchData(process.env.GH_TOKEN || process.env.PAT_1), at: Date.now(), live: true }
  } catch (err) {
    console.error('github fetch failed:', err.message)
    cached = { data: cached?.data ?? fallback, at: Date.now() - TTL + 60_000, live: false }
  }
  return cached
}

export default async function handler(req, res) {
  const name = String(req.query.name ?? '')
  const { data, live } = LIVE.has(name) ? await liveData() : { data: fallback, live: true }
  const svg = render(name, data)
  if (!svg) {
    res.status(404).setHeader('content-type', 'text/plain').send('not found')
    return
  }
  res.setHeader('content-type', 'image/svg+xml; charset=utf-8')
  const ttl = name === 'tower.svg' ? 'public, max-age=300, s-maxage=600, stale-while-revalidate=300' : 'public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400'
  res.setHeader('cache-control', live ? ttl : 'public, max-age=60, s-maxage=300')
  res.status(200).send(svg)
}
