# Plano de Implementação por Módulos (Frontend + Mock)

Objetivo: entregar um protótipo 100% funcional e visualmente impactante, cobrindo TODOS os módulos do PRD apenas no frontend, com dados mockados (e mantendo a busca real de CNJ já existente).

## 0) Resumo de Cobertura Atual (código)
- [x] Base Next.js 14 (App Router), Tailwind e layout — `apps/web`
- [x] Home com navegação para Clientes, Processos e Buscar CNJ — `apps/web/app/page.tsx`
- [x] Clientes (lista mock) — `apps/web/app/clientes/page.tsx`
- [x] Processos (lista mock + detalhe com tabs) — `apps/web/app/processos/*`
- [x] Buscar CNJ (real, via scraper) + fallback de CAPTCHA — `apps/web/app/buscar/page.tsx`
- [x] Mock API para clients/processes/movements — `apps/web/app/api/mock/*` e `apps/web/mocks/*.json`
- [x] Scraper TJSP funcional (Playwright) — `apps/scraper`
- [ ] Falta: Autenticação (UI), Alertas (UI), Dashboard (UI), Configurações (UI), Experiência visual refinada

---

## 1) Fundações de UI/UX (Design System leve)
- [x] Layout global: Header com navegação, Breadcrumbs e Search bar — `apps/web/components/layout/*`, `app/layout.tsx`
- [x] Sidebar (opcional em desktop) + Mobile menu — `components/layout/sidebar.tsx`
- [x] Paleta de cores, tipografia e espaçamentos consistentes (tokens) — `app/globals.css`
- [x] Componentes base: `Button`, `Input`, `Select`, `Badge`, `Card`, `Table`, `Modal`, `Tabs`, `Toast` — `components/ui/*`
- [x] Estados de carregamento (skeletons) e vazios (empty states) padronizados — `components/ui/skeleton.tsx`, `components/ui/empty.tsx`
- [x] Tema claro/escuro (toggle) e responsividade completa — `tailwind.config.js (darkMode)`, `components/ui/theme-toggle.tsx`

## 2) Módulo 1 — Autenticação e Acesso (Mock)
- [x] Páginas: `/auth/login`, `/auth/register`, `/auth/forgot`, `/auth/2fa` (UI) — `apps/web/app/auth/*`
- [x] Simular sessão com `localStorage` e Context — `apps/web/contexts/auth.tsx`
- [x] Papéis mock (admin/advogado/estagiario) e RBAC leve no menu — `Navbar`
- [x] Seletor de escritório (multi-tenant mock) no Header — `Navbar`
- [x] Interceptar rotas privadas (guard) — `components/auth/guard.tsx` integrado ao `Shell`

## 3) Módulo 2 — CRM Jurídico (Mock)
- [x] Lista de clientes com filtros/busca — `apps/web/app/clientes/page.tsx`
- [x] Formulário de novo e edição — rotas `/clientes/novo`, `/clientes/[id]/editar`
- [x] Detalhe do cliente com processos relacionados — `/clientes/[id]`
- [x] Tabela com paginação/sort e export CSV — lista de clientes
- [x] Mock API e datasets: `clients.json` (existente) e `users.json` + endpoint `/api/mock/users`

## 4) Módulo 3 — Processos (Mock + Real CNJ)
- [x] Formulário de novo processo com máscara CNJ e validação (UI) — `/processos/novo`
- [x] Detalhe enriquecido (`/processos/[cnj]`): timeline de movimentações, tags/status, comentários (mock)
- [x] Upload/Anexos (mock: metadados e links simulados) — aba “Anexos”
- [x] Associação cliente ↔ processo (UI + mock) — link para cliente e seleção no formulário
- [x] Marcação de “novas movimentações” (diff simulado) — destaque “novo” e botão “Marcar como lidas”
- [x] Busca CNJ real já conectada (manter)

## 5) Módulo 4 — Consulta ao TJSP (Frontend)
- [x] Indicador de última atualização e tempo de resposta — página `/buscar`
- [x] Histórico de consultas (localStorage) com reuso por CNJ — lista “Histórico recente”
- [x] Tratamento de erro/captcha refinado — instruções + botão “Ver exemplo”
- [x] Preferências de consulta (mock) — cache on/off, TTL e retries (UI)

## 6) Módulo 5 — Alertas e Notificações (Mock)
- [x] Centro de notificações (`/notificacoes`) com filtro (novo, lido, falho)
- [x] Preferências por usuário (`/config/notificacoes`): e‑mail, WhatsApp, web (mock)
- [x] Simulador “Gerar alerta” (CNJ, tipo, canal, mensagem)
- [x] Logs de entrega (status + timestamps) exibidos por item
- [x] Mock API e datasets: `notifications.json`, `preferences.json`

## 7) Módulo 6 — Dashboard e Métricas (Mock)
- [x] Página `/dashboard` com cards de KPIs do PRD:
  - [x] Processos ativos por área (gráfico de barras/pizza)
  - [x] Tempo médio de tramitação (card)
  - [x] Movimentações novas por semana (linha/área)
  - [x] Ranking de clientes e casos mais ativos (tabela/top N)
- [x] Gráficos por SVG (sem dependências externas) para manter leveza
- [x] Mock API e dataset: `apps/web/mocks/dashboard.json` + rota `/api/mock/dashboard`

## 8) Segurança e Compliance (UI simulada)
- [x] Página `/legal` com Termos e Privacidade — texto ampliado
- [x] Seção “Auditoria” (mock): rota `/auditoria` + API `/api/mock/audit`
- [x] Selo/Badge em páginas com dados — componente `DataAccessBadge`

## 9) Configurações do Escritório (Mock)
- [x] Página `/config` (abas): Geral, Usuários e Papéis, Integrações, Preferências
- [x] Integrações (mock): Brevo, Evolution API — inputs + persistência local
- [x] Branding (mock): nome do escritório, logomarca (URL) — persistência local
- [x] Usuários (mock): alterar papéis com persistência local

## 10) Experiência de Demo e Impacto Visual
- [x] Dashboard como landing após login (pos‑login redireciona p/ `/dashboard`), com KPIs e highlights
- [x] “Wow”: timeline estilizada de movimentações + badges “novo”
- [x] Quick Actions na Home: cadastrar cliente, novo processo, buscar CNJ
- [x] Guia interativo (coach) acionado pelo botão “Ajuda” no header
- [x] Modo apresentação (toggle no header) — oculta banners/hints

---

## 11) Infra de Mock e Dados
- [x] Mocks expandidos: `users.json`, `notifications.json`, `preferences.json`, `dashboard.json`, `org.json`, `audit.json`
- [x] Endpoints Next `/api/mock/*`: clients, processes(+detail), movements, users, notifications, preferences, dashboard, org, audit
- [x] Utilitário de geração (faker‑like): rota `/dev/massa` para criar clientes e processos (localStorage)
- [x] Persistência local: clientes/processos/usuários/integrações/org/notificações/preferências via localStorage

## 12) Roteiro de Entrega (Frontend)
- [ ] Dia 1: Fundações de UI + Auth (mock) + Navegação/guards
- [ ] Dia 2: CRM (listas, formulários, detalhes) + dados mock
- [ ] Dia 3: Processos (form, detalhe rico, anexos mock) + buscar CNJ integrada
- [ ] Dia 4: Dashboard (gráficos) + Alertas/Notificações (UI) + Configurações
- [ ] Dia 5: Polimento visual, estados de erro/vazio/skeleton, teste de demo

## 13) Critérios de Aceite (Protótipo Frontend)
- [x] Todas as rotas funcionais com mock ou integração real (CNJ) — `/clientes`, `/clientes/[id]`, `/clientes/[id]/editar`, `/processos`, `/processos/novo`, `/processos/[cnj]`, `/buscar` (real), `/notificacoes`, `/config`, `/config/notificacoes`, `/dashboard`, `/auditoria`, `/legal`
- [x] Navegação responsiva, UX fluida e loading states adequados — `components/layout/*`, banners e loaders em páginas (Clientes/Processos/Detalhes/Dashboard)
- [x] Dashboard com KPIs do PRD (mock) — `/dashboard` + `/api/mock/dashboard`
- [x] Notificações e preferências (mock) operacionais no front — `/notificacoes`, `/config/notificacoes`
- [x] Login/roles simulados e guards de rota funcionando — `contexts/auth`, `components/auth/guard`

## 14) Observações
- Este plano foca exclusivamente em frontend e mocks, conforme pedido.
- A integração real com TJSP já existe; priorizar estabilidade visual e narrativa de valor.
- Quando for evoluir para MVP real, migrar os mocks para API/DB e ativar RLS, autenticação real e notificações.
