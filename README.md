# LexOS™ Demo — Protótipo Visual (Mock + TJSP)

Protótipo para demonstração: UI com dados mockados e busca real de CNJ no TJSP via serviço scraper (Playwright).

## Requisitos
- Node.js 18+ (recomendado 20+)
- npm (v10+)

## Ambiente
1) Copie as variáveis de ambiente:
- `cp apps/web/.env.local.example apps/web/.env.local`
- `cp apps/scraper/.env.local.example apps/scraper/.env.local`

2) (Opcional) Ajuste:
- `apps/web/.env.local` — `SCRAPER_API_URL` (padrão http://localhost:4001)
- `apps/web/.env.local` — `NEXT_PUBLIC_DEMO_CNJ_SAMPLE` (CNJ amigável para demo)
- `apps/scraper/.env.local` — delays, timeout, rate limit, user agents

3) Instale os browsers do Playwright (para o scraper):
- `npx playwright install chromium`

## Instalação
- `npm --workspace @lexos/web install`
- `npm --workspace @lexos/scraper install`

## Desenvolvimento
- Rodar ambos os serviços:
  - `npm run dev`
- Acessos:
  - Web: http://localhost:3001
  - Scraper health: http://localhost:4001/health

## Produção (build e start)
- `npm run build`
- `npm run start`

## Verificação rápida
- `npm run demo:check` — verifica envs e health do scraper.

## Estrutura
- `apps/web` — Next.js 14 + Tailwind (App Router)
- `apps/scraper` — Express + Playwright (chromium)
- `apps/web/mocks/*.json` — datasets mock

## CNJs amigáveis para demo
Veja `docs/CNJ_SAMPLES.md` e configure `NEXT_PUBLIC_DEMO_CNJ_SAMPLE`.

## Aviso legal
Uso demonstrativo apenas, com processos públicos. Veja `apps/web/app/legal/page.tsx`.

