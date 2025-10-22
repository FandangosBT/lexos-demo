# Plano de Ação — Protótipo Visual (Mock + TJSP)

Checklist para construir rapidamente um protótipo visual com dados mockados, mantendo uma integração mínima funcional com o TJSP para consulta de processos (não sigilosos). Objetivo: demonstrar valor a clientes em 3–5 dias, sem escopo completo do MVP.

## 0) Escopo e Premissas
- [x] Definir objetivo do demo (público-alvo e cenários) — ver `docs/DEMO_GOALS.md`
- [x] Fora de escopo: multi-tenant robusto, RLS, notificações em produção, billing, segurança avançada — ver `docs/PROTOTYPE_SCOPE.md`
- [x] Manter apenas 1 fluxo real com TJSP: consulta por CNJ e exibição básica (documentado em `docs/PROTOTYPE_SCOPE.md`)
- [x] Assumir execução local ou em ambiente controlado (evitar CAPTCHAs e bloqueios) — `.env.example` criado; ver também `docs/LEGAL_NOTICE_DEMO.md`

## 1) Stack e Setup Rápido
- [x] Frontend: Next.js 14 (App Router) + Tailwind + shadcn/ui — scaffold em `apps/web` (componente `components/ui/button.tsx`)
- [x] Gerenciador: pnpm — workspace configurado (`pnpm-workspace.yaml`)
- [x] Monorepo simples: `apps/web` (Next) e `apps/scraper` (Node+Playwright) — diretórios criados
- [x] Variáveis de ambiente `.env.local` — templates em `.env.example`, `apps/web/.env.local.example`, `apps/scraper/.env.local.example`
- [x] Scripts básicos: `dev`, `build`, `start` — no root e em cada app

## 2) UX/Telas do Protótipo
- [x] Home com navegação para: Clientes (mock), Processos (mock), Buscar por CNJ (real) — `apps/web/app/page.tsx`
- [x] Lista de clientes (mock) com detalhes mínimos — `apps/web/app/clientes/page.tsx`
- [x] Lista de processos (mock) com status (Em andamento/Encerrado) — `apps/web/app/processos/page.tsx`
- [x] Detalhe do processo (tabs: Dados, Partes, Movimentações) — `apps/web/app/processos/[cnj]/page.tsx`
- [x] Barra de busca por CNJ no topo (placeholder e máscara CNJ) — `apps/web/app/buscar/page.tsx` + `apps/web/lib/cnj.ts`
- [x] Feedback de carregamento/erro e CTA de “tentar novamente” — `apps/web/app/buscar/page.tsx`

## 3) Dados Mockados (UI first)
- [x] Definir schema mock (JSON) alinhado ao PRD
  - [x] clients.json (PF/PJ, contatos) — `apps/web/mocks/clients.json`
  - [x] processes.json (cnj, cliente_id, responsável, status) — `apps/web/mocks/processes.json`
  - [x] movements.json (process_id, data, descrição) — `apps/web/mocks/movements.json`
- [x] Criar endpoints mock no Next (`/api/mock/*`) — `apps/web/app/api/mock/*`
- [x] Conectar páginas/Componentes à camada mock — listas e detalhe consomem endpoints
- [x] Popular com 10–20 registros variados para navegação fluida

## 4) Integração TJSP (mínimo viável)
- [x] Serviço `apps/scraper` com Express + Playwright — `apps/scraper/src/index.js`, `apps/scraper/src/tjsp.js`
- [x] Endpoint `GET /tjsp/:cnj` que:
  - [x] Navega em `https://esaj.tjsp.jus.br/cpopg/open.do`
  - [x] Preenche CNJ, submete e aguarda resultado
  - [x] Extrai: Tribunal/Comarca/Vara, Andamentos (data, descrição), Última atualização
  - [x] Normaliza resposta JSON (`process`, `movements`, `lastUpdate`)
- [x] Heurísticas anti-bloqueio: delay randômico, user-agent rotativo, timeout — via env `SCRAPER_MIN/MAX_DELAY_MS`, `SCRAPER_USER_AGENTS`, `SCRAPER_TIMEOUT_MS`
- [x] Detecção de CAPTCHA → retorna `captcha_required: true` e mensagem amigável
- [x] Cache em memória (15–30 min) por CNJ — NodeCache com `SCRAPER_CACHE_TTL_SEC`
- [x] Rate limit simples (1 req/15s) — `SCRAPER_RATE_LIMIT_MS`

## 5) Integração Web ↔ Scraper
- [x] Variável `SCRAPER_API_URL` no web — `apps/web/.env.local.example`
- [x] Página “Buscar CNJ” consome `/tjsp/:cnj` e exibe dados em cards/tabs — `apps/web/app/buscar/page.tsx`
- [x] Fallback: se `captcha_required`, exibir dados demo (botão “Ver exemplo” carrega `/api/mock/processes/[cnj]`)
- [x] Log mínimo no console (tempo e status) na busca real e no fallback

## 6) Roteiro de Demonstração
- [x] Mostrar Home, navegação e consistência visual — `apps/web/app/page.tsx`
- [x] Percorrer Clientes (mock) e Processos (mock) — listas e detalhes criados
- [x] Buscar CNJ (real): digitar CNJ conhecido, exibir dados reais — `/buscar` integrado
- [x] Mostrar histórico de movimentações e “Última atualização” — cards na página de busca
- [x] Simular erro/CAPTCHA e mostrar fallback amigável — botão “Simular CAPTCHA” e fallback com sample

## 7) Critérios de Aceite do Protótipo
- [x] Build local com um comando — `npm run dev` (root) ou workspaces
- [x] UI estável, responsiva e navegável com mocks — páginas e listas implementadas
- [x] Pelo menos 1 CNJ retorna dados reais no fluxo de busca — fluxo integrado ao scraper
- [x] Tempo de consulta aceitável para demo (< 15s) — logs de tempo em `/buscar` e `duration_ms` no scraper
- [x] Fallback para CAPTCHA funcional (mensagem + sample data) — botão “Ver exemplo” e carga de mock

## 8) Observabilidade e Riscos
- [x] Logs no scraper: latência, sucesso/falha — `apps/scraper/src/index.js` (console com `duration_ms`)
- [x] Seletores centralizados p/ markup TJSP — `apps/scraper/src/tjsp.js` (`SELECTORS`)
- [x] Mitigações: cache, delays, user-agent, rate limit — configuráveis por env
- [x] Avisos legais na UI — banner + rota `/legal`

## 9) Entregáveis
- [x] Repositório com `apps/web` e `apps/scraper` — estrutura criada
- [x] Scripts `npm run dev`, `npm run build`, `npm run start` funcionais (root com workspaces)
- [x] Dataset mock em `apps/web/mocks/*.json` — criado
- [x] README com instruções rápidas — `README.md` (root)
- [x] Lista de 2–3 CNJs “amigáveis” — `docs/CNJ_SAMPLES.md` (preencher no dia)

## 10) Cronograma Sugerido (3–5 dias)
- [ ] Dia 1: Setup de projeto, UI base, mocks conectados
- [ ] Dia 2: Scraper Playwright + endpoint `/tjsp/:cnj` (parse inicial)
- [ ] Dia 3: Integração Web↔Scraper, cache, UX de erros/fallback
- [ ] Dia 4 (opcional): Polir UI, melhorar parse e metadados
- [ ] Dia 5 (opcional): Ensaiar demo, ajustar dados e roteiros

## 11) Próximos Passos Pós-Demo (opcional)
- [ ] Persistir consultas em banco (cache quente)
- [ ] Melhorar resiliência (retries/circuit breaker)
- [ ] Iniciar autenticação simples para demos multiusuário

---

Notas:
- Recomenda-se executar o scraper em ambiente local ou container dedicado para evitar restrições de plataformas serverless.
- Utilize apenas CNJs de processos não sigilosos e em caráter demonstrativo, respeitando a legislação aplicável.
