import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import NodeCache from 'node-cache'
import { scrapeTJSPByCNJ } from './tjsp.js'

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 4001
const cacheTtl = Number(process.env.SCRAPER_CACHE_TTL_SEC || 1200)
const cache = new NodeCache({ stdTTL: cacheTtl, checkperiod: Math.min(cacheTtl, 60) })
const rateLimitMs = Number(process.env.SCRAPER_RATE_LIMIT_MS || 15000)
let lastRequestAt = 0

function onlyDigits(s) {
  return String(s || '').replace(/\D+/g, '')
}

app.get('/health', (req, res) => {
  res.json({ ok: true })
})

app.get('/tjsp/:cnj', async (req, res) => {
  const startedAt = Date.now()
  const { cnj } = req.params
  if (!cnj) return res.status(400).json({ error: 'CNJ obrigatório' })
  const digits = onlyDigits(cnj)
  if (digits.length !== 20) {
    return res.status(400).json({ error: 'CNJ inválido. Esperado 20 dígitos.' })
  }

  // Global rate limit simples
  const now = Date.now()
  if (now - lastRequestAt < rateLimitMs) {
    const waitMs = rateLimitMs - (now - lastRequestAt)
    return res.status(429).json({ rate_limited: true, retry_after_ms: waitMs })
  }
  lastRequestAt = now

  // Cache
  const key = `tjsp:${digits}`
  const cached = cache.get(key)
  if (cached) return res.json({ ...cached, cache: true })

  try {
    console.log('[tjsp] request', { cnj, digits, time: new Date(startedAt).toISOString() })
    const result = await scrapeTJSPByCNJ(cnj)
    if (result.captcha_required) {
      const sample = process.env.DEMO_CNJ_SAMPLE || '0000000-00.0000.0.00.0000'
      const ms = Date.now() - startedAt
      console.warn('[tjsp] captcha_required', { cnj, ms })
      return res.json({ ...result, sampleCnj: sample, duration_ms: ms })
    }
    cache.set(key, result)
    const ms = Date.now() - startedAt
    console.log('[tjsp] success', { cnj, movements: result.movements?.length || 0, ms })
    return res.json({ ...result, duration_ms: ms })
  } catch (err) {
    const msg = String(err && err.message ? err.message : err)
    const lower = msg.toLowerCase()
    const needsInstall = lower.includes('executable doesn\'t exist') || lower.includes('browser')
    const ms = Date.now() - startedAt
    console.error('[tjsp] error', { cnj, ms, error: msg })
    return res.status(500).json({
      error: 'Falha ao consultar o TJSP',
      detail: msg,
      playwright_install_required: needsInstall || undefined,
      hint: needsInstall ? 'Instale os navegadores: npx playwright install chromium' : undefined,
      duration_ms: ms,
    })
  }
})

app.listen(PORT, () => {
  console.log(`Scraper API listening on http://localhost:${PORT}`)
})
