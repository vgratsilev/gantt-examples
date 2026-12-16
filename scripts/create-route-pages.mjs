import { copyFile, mkdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const solutionIds = JSON.parse(await readFile(new URL('../src/solutionIds.json', import.meta.url), 'utf8'))
const routes = ['comparison', ...Object.values(solutionIds).map(id => `examples/${id}`)]

for (const route of routes) {
  const directory = join('dist', route)
  await mkdir(directory, { recursive: true })
  await copyFile('dist/index.html', join(directory, 'index.html'))
}
