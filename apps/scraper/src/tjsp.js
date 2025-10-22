import { chromium } from 'playwright'

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

function randomBetween(min, max) {
  const a = Number(min) || 500
  const b = Number(max) || a
  const lo = Math.min(a, b)
  const hi = Math.max(a, b)
  return Math.floor(Math.random() * (hi - lo + 1)) + lo
}

function pickUserAgent() {
  const raw = process.env.SCRAPER_USER_AGENTS || ''
  const list = raw.split('|').map((s) => s.trim()).filter(Boolean)
  if (list.length === 0) return undefined
  return list[Math.floor(Math.random() * list.length)]
}

function isLikelyCaptcha(text) {
  const t = (text || '').toLowerCase()
  return (
    t.includes('captcha') ||
    t.includes('não sou um robô') ||
    t.includes('recaptcha') ||
    t.includes('tráfego incomum') ||
    t.includes('acesso negado')
  )
}

const SELECTORS = {
  cnjCandidates: [
    '#numeroDigitoAnoUnificado',
    'input[name="numeroDigitoAnoUnificado"]',
    'input[name="numeroProcesso"]',
    'input[type="text"]',
  ],
  submitButtons: [
    '#pbConsultar',
    'button[type="submit"]',
    'input[type="submit"]',
    'button:has-text("Consultar")',
  ],
  resultAny: '#containerDadosProcesso, #divPartesPrincipais, #tabelaTodasMovimentacoes',
  captchaAny: 'iframe[src*="recaptcha"], .g-recaptcha',
}

export async function scrapeTJSPByCNJ(cnj) {
  const baseUrl = process.env.TJSP_BASE_URL || 'https://esaj.tjsp.jus.br/cpopg/open.do'
  const timeout = Number(process.env.SCRAPER_TIMEOUT_MS || 30000)
  const minDelay = Number(process.env.SCRAPER_MIN_DELAY_MS || 800)
  const maxDelay = Number(process.env.SCRAPER_MAX_DELAY_MS || 1600)
  const userAgent = pickUserAgent()

  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({ userAgent })
  const page = await context.newPage()

  try {
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded', timeout })

    // Small random delay to look human
    await sleep(randomBetween(minDelay, maxDelay))

    // Try common selectors for CNJ input and submit
    let filled = false
    for (const sel of SELECTORS.cnjCandidates) {
      const el = await page.$(sel)
      if (el) {
        await el.fill(cnj)
        filled = true
        break
      }
    }

    if (!filled) {
      // Try to paste via evaluate if no specific input found
      await page.evaluate((val) => {
        const input = document.querySelector('input[type="text"], input')
        if (input) {
          input.value = val
          input.dispatchEvent(new Event('input', { bubbles: true }))
        }
      }, cnj)
    }

    // Submit via known button or press Enter
    let clicked = false
    for (const sel of SELECTORS.submitButtons) {
      const btn = await page.$(sel)
      if (btn) {
        await btn.click()
        clicked = true
        break
      }
    }
    if (!clicked) {
      await page.keyboard.press('Enter')
    }

    // Wait for results or captcha indication
    const outcome = await Promise.race([
      page.waitForSelector(SELECTORS.resultAny, { timeout }),
      page.waitForSelector(SELECTORS.captchaAny, { timeout }),
    ]).catch(() => null)

    const bodyText = (await page.content()).toString()
    if (!outcome || isLikelyCaptcha(bodyText)) {
      return { captcha_required: true, message: 'CAPTCHA ou bloqueio detectado. Tente novamente mais tarde.' }
    }

    // Extract data
    const data = await page.evaluate(() => {
      function pickText(sel) {
        const el = document.querySelector(sel)
        return el ? el.textContent.trim() : null
      }

      // Tribunal is fixed for this scraper
      const tribunal = 'TJSP'

      // Attempt to read comarca/vara from labels
      let comarca = null
      let vara = null
      const labels = Array.from(document.querySelectorAll('body *'))
        .filter((el) => el.children.length === 0 && el.textContent)
        .slice(0, 2000)
      for (const el of labels) {
        const t = el.textContent.trim()
        if (!comarca && /^comarca\b/i.test(t)) {
          comarca = t.replace(/comarca\s*[:\-]?\s*/i, '')
        }
        if (!vara && /^vara\b/i.test(t)) {
          vara = t.replace(/vara\s*[:\-]?\s*/i, '')
        }
        if (comarca && vara) break
      }

      // Movements: try common table/class patterns
      const movements = []
      const rowPatterns = [
        ['#tabelaTodasMovimentacoes tr', 'td'],
        ['table tr', 'td'],
        ['.divMovimentacao, .linhaMovimentacao', ''],
      ]
      const dateRegex = /\b(\d{2}\/\d{2}\/\d{4})\b/
      for (const [rowsSel, cellSel] of rowPatterns) {
        const rows = Array.from(document.querySelectorAll(rowsSel))
        for (const row of rows) {
          let dateText = null
          let descText = null
          if (cellSel) {
            const cells = Array.from(row.querySelectorAll(cellSel))
            if (cells.length >= 2) {
              dateText = cells[0].textContent.trim()
              descText = cells.slice(1).map((c) => c.textContent.trim()).join(' ')
            }
          } else {
            const t = row.textContent.trim()
            const m = t.match(dateRegex)
            if (m) {
              dateText = m[1]
              descText = t.replace(dateRegex, '').trim()
            }
          }
          if (dateText && descText) {
            movements.push({ date: dateText, description: descText })
          }
        }
        if (movements.length) break
      }

      // Last update: try to find label
      let lastUpdate = null
      const allText = document.body.innerText || ''
      const mUpd = allText.match(/\b(última\s+atualiza[cç][aã]o)\b.*?(\d{2}\/\d{2}\/\d{4})/i)
      if (mUpd) lastUpdate = mUpd[2]

      return { tribunal, comarca, vara, movements, lastUpdate }
    })

    return {
      captcha_required: false,
      process: {
        cnj,
        tribunal: data.tribunal || 'TJSP',
        comarca: data.comarca || null,
        vara: data.vara || null,
        lastUpdate: data.lastUpdate || new Date().toISOString(),
      },
      movements: data.movements || [],
      source: 'tjsp',
    }
  } finally {
    await page.close().catch(() => {})
    await context.close().catch(() => {})
    await browser.close().catch(() => {})
  }
}
