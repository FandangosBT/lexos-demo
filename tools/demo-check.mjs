#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import http from 'node:http'

function exists(p) {
  try { fs.accessSync(p); return true } catch { return false }
}

function readJSON(p) {
  try { return JSON.parse(fs.readFileSync(p, 'utf8')) } catch { return null }
}

function getEnvFile(p) {
  return exists(p) ? p : null
}

function checkHealth(url, timeoutMs = 3000) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      const ok = res.statusCode === 200
      let data = ''
      res.on('data', (c) => (data += c))
      res.on('end', () => resolve({ ok, status: res.statusCode, body: data }))
    })
    req.on('error', (e) => resolve({ ok: false, error: String(e) }))
    req.setTimeout(timeoutMs, () => {
      req.destroy(new Error('timeout'))
    })
  })
}

async function main() {
  const root = process.cwd()
  const webPkg = readJSON(path.join(root, 'apps/web/package.json'))
  const scraperPkg = readJSON(path.join(root, 'apps/scraper/package.json'))
  const envWeb = getEnvFile(path.join(root, 'apps/web/.env.local'))
  const envScraper = getEnvFile(path.join(root, 'apps/scraper/.env.local'))

  console.log('Node:', process.version)
  console.log('Workspaces found:', Boolean(webPkg && scraperPkg))
  console.log('Env files:', { web: Boolean(envWeb), scraper: Boolean(envScraper) })

  const health = await checkHealth('http://localhost:4001/health').catch(() => ({ ok: false }))
  console.log('Scraper health:', health)

  if (!health.ok) {
    console.log('\nHint: start services:')
    console.log('  npm run -w @lexos/scraper dev')
    console.log('  npm run -w @lexos/web dev')
  }
}

main().catch((e) => {
  console.error('demo-check failed:', e)
  process.exit(1)
})

