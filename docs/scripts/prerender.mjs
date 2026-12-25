/**
 * Runs after the client and server builds. Writes one HTML file per page with
 * its own head tags and readable content, plus sitemap.xml, into dist/.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-ssr')

process.env.NODE_ENV = 'production'
const { renderPages, renderSitemap } = await import(
  pathToFileURL(path.join(serverDir, 'entry-server.js')).href
)

const template = readFileSync(path.join(dist, 'index.html'), 'utf8')
const headSlot = /<!--route-head-->[\s\S]*?<!--\/route-head-->/
const bodySlot = '<div id="root"></div>'
if (!headSlot.test(template) || !template.includes(bodySlot)) {
  throw new Error('index.html must keep the route-head comments and an empty #root element')
}

const pages = renderPages()
for (const { path: route, head, body } of pages) {
  const html = template
    .replace(headSlot, () => head)
    .replace(bodySlot, () => `<div id="root">${body}</div>`)
  const file = path.join(dist, route, 'index.html')
  mkdirSync(path.dirname(file), { recursive: true })
  writeFileSync(file, html)
}
writeFileSync(path.join(dist, 'sitemap.xml'), renderSitemap())
rmSync(serverDir, { recursive: true, force: true })
console.log(`Prerendered ${pages.length} pages and sitemap.xml`)
// React opens a MessageChannel that would keep the process alive
process.exit()
