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

async function visitCount(ua) {
  try {
    const res = await fetch('https://komarev.com/ghpvc/?username=MarvelCollin&abbreviated=false', { signal: AbortSignal.timeout(4000), headers: { 'user-agent': ua || 'marvelcollin-readme' } })
    if (!res.ok) return null
    const texts = [...(await res.text()).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1])
    const n = Number((texts.at(-1) ?? '').replace(/[^0-9]/g, ''))
    return Number.isFinite(n) && texts.length ? n : null
  } catch (err) {
    console.error('visit counter failed:', err.message)
    return null
  }
}

const SECURITY = {
  'x-content-type-options': 'nosniff',
  'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'",
  'referrer-policy': 'no-referrer',
}

export default async function handler(req, res) {
  for (const [k, v] of Object.entries(SECURITY)) res.setHeader(k, v)
  try {
    await serve(req, res)
  } catch (err) {
    console.error('render failed:', err.message)
    res.status(500).setHeader('content-type', 'text/plain').send('error')
  }
}

async function serve(req, res) {
  const name = String(req.query.name ?? '')
  if (name === 'visits.svg') {
    const svg = render(name, { ...fallback, visits: await visitCount(String(req.headers?.['user-agent'] ?? '')) })
    res.setHeader('content-type', 'image/svg+xml; charset=utf-8')
    res.setHeader('cache-control', 'no-cache, no-store, max-age=0, must-revalidate')
    res.setHeader('expires', '0')
    res.status(200).send(svg)
    return
  }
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
