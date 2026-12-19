// Serve this preview folder: node serve.mjs
// Then open http://127.0.0.1:18200/ on this computer.
// A phone on the same Wi-Fi can use http://<this-pc-ip>:18200/ if Windows Firewall allows it.
import http from 'node:http'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const types = { '.html': 'text/html; charset=utf-8', '.tgml': 'application/xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.js': 'text/javascript' }
const port = 18200
http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x')
  const rel = decodeURIComponent(u.pathname).replace(/^\/+/, '') || 'index.html'
  const p = path.join(root, rel)
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-cache' })
  fs.createReadStream(p).pipe(r)
}).listen(port, '0.0.0.0', () => {
  console.log('http://127.0.0.1:' + port + '/')
  for (const list of Object.values(os.networkInterfaces())) {
    for (const n of list || []) if (n.family === 'IPv4' && !n.internal) console.log('http://' + n.address + ':' + port + '/')
  }
})
