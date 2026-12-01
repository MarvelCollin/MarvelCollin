import { writeFileSync, readFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { render, NAMES, sceneAt } from './render.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'assets')
mkdirSync(outDir, { recursive: true })
const data = JSON.parse(readFileSync(join(root, 'gen', 'data.json'), 'utf8'))
const now = sceneAt()
const scene = { ...now, phase: process.env.PHASE || now.phase, rain: process.env.RAIN ? process.env.RAIN === '1' : now.rain, weekend: process.env.WEEKEND ? process.env.WEEKEND === '1' : now.weekend, event: process.env.EVENT === 'none' ? null : process.env.EVENT || now.event }
console.log('scene', scene)

for (const name of NAMES) {
  const svg = render(name, data, scene)
  writeFileSync(join(outDir, name), svg)
  console.log(`${name} ${(svg.length / 1024).toFixed(1)}KB`)
}
