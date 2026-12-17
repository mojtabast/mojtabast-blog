// Copies every non-markdown file next to a post (images, gifs, ...) to
// public/posts/<folder>/ so they are served at /posts/<folder>/<file>.
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const postsDir = path.join(root, 'content/posts')
const outDir = path.join(root, 'public/posts')

fs.rmSync(outDir, { recursive: true, force: true })

for (const folder of fs.readdirSync(postsDir)) {
  const dir = path.join(postsDir, folder)
  if (!fs.statSync(dir).isDirectory()) continue
  for (const file of fs.readdirSync(dir)) {
    if (/\.mdx?$/.test(file)) continue
    const target = path.join(outDir, folder, file)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.copyFileSync(path.join(dir, file), target)
  }
}
