# @lexos/scraper — Serviço TJSP (stub)

API simples em Node.js para integração futura com TJSP via Playwright.

## Endpoints
- `GET /health` — healthcheck
- `GET /tjsp/:cnj` — stub que retorna estrutura normalizada e cache básico

## Scripts
- `pnpm dev` — inicia na porta definida em `PORT` (padrão 4001)
- `pnpm start` — inicia o servidor

## Configuração
- Copie `.env.local.example` para `.env.local`
- Execute com `pnpm dev`

> Nota: A automação Playwright será implementada no passo 4 do checklist.

