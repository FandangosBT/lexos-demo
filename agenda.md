# Plano de Implementação — Módulo de Agenda (Frontend + Mock)

## Objetivo
Entregar um módulo de Agenda 100% visual, integrado ao protótipo, para:
- Controlar compromissos do dia/semana (criar, visualizar, editar e remover — mock).
- Gerar notificações (mock) a partir de lembretes dos eventos.
- Imprimir a agenda semanal com layout otimizado (tela de impressão).

Escopo: Somente frontend (Next.js App Router) e dados mockados. Persistência local via `localStorage` (overrides), seguindo o padrão já usado em clientes/processos.

---

## Rotas e Navegação
- `/agenda` — visão semanal (padrão), barra de filtros, mini calendário para navegar entre semanas.
- `/agenda/dia` — visão diária (lista por horário com eventos do dia selecionado).
- `/agenda/novo` — criação de compromisso (form/Modal com validação básica).
- `/agenda/[id]/editar` — edição/remoção de compromisso.
- `/agenda/imprimir` — layout de impressão (sem header/sidebar), botão “Imprimir”.

Atalhos de navegação na Navbar (exibir link “Agenda”). Integração com guardas de rota existentes (somente usuários logados).

---

## Modelo de Dados (Mock)
Arquivo base: `apps/web/mocks/agenda.json`

Evento (schema sugerido):
- `id: string`
- `title: string` (ex.: “Audiência de conciliação”)
- `dateStart: string` (ISO, ex.: `2025-10-23T14:00:00-03:00`)
- `dateEnd: string` (ISO)
- `type: 'audiência' | 'reunião' | 'prazo' | 'tarefa' | 'outro'`
- `location?: string` (ex.: “Fórum João Mendes” ou link de reunião)
- `owner: string` (ex.: “Dra. Ana”)
- `attendees?: string[]` (ex.: [“Cliente: Maria Silva”])
- `related?: { clientId?: string; cnj?: string }` (deep-link para cliente/processo)
- `status: 'previsto' | 'confirmado' | 'concluído' | 'cancelado'`
- `notes?: string`
- `reminders?: number[]` (minutos antes, ex.: [60, 15])

---

## Endpoints Mock (Next.js)
- `GET /api/mock/agenda` — lista todos (com query opcional: `from`, `to`, `owner`, `type`, `q`).
- `GET /api/mock/agenda/[id]` — item detalhado.

Observação: segui o padrão do projeto (apenas GET), mutações serão simuladas no front com `localStorage` (overrides + deleted).

---

## Camada de Store (Local)
Arquivo: `apps/web/lib/agenda-store.ts`
- `fetchBaseAgenda(): Promise<Event[]>` — lê `GET /api/mock/agenda`.
- `getAgendaMerged(): Promise<Event[]>` — combina base + overrides `localStorage` − itens deletados (padrão clientes/processos).
- `getEventsInRange(from: string, to: string): Promise<Event[]>` — filtro por intervalo.
- `getEvent(id: string): Promise<Event | undefined>` — detalhe via merged.
- `upsertEvent(e: Event): Promise<void>` — grava em overrides e remove de `deleted`.
- `deleteEvent(id: string): Promise<void>` — marca em `deleted`.

Chaves `localStorage`:
- `lexos_demo_agenda_overrides_v1`
- `lexos_demo_agenda_deleted_v1`

---

## Componentes de UI
- `AgendaWeekGrid` — grade semanal (colunas: seg‑dom; linhas: horas). Renderiza `EventCard` nas faixas de horário e lida com overlaps simples.
- `AgendaDayList` — lista por horário do dia, com separadores visuais (08:00, 09:00...).
- `EventCard` — cartão compacto (título, horário, indicador de tipo/status, dot de cor por tipo).
- `AgendaFilters` — topo com filtros: semana (prev/hoje/next), owner, type, busca (`q`), botão “Novo” e botão “Imprimir”.
- `AgendaForm` — formulário (título, início, fim, tipo, local, owner, related CNJ/cliente, reminders, status, notas).
- `MiniMonthPicker` — mini calendário (mudar semana corrente) — simples, sem dependências externas.

Estilo: utilizar tokens e classes existentes (Card, Button, Select, Input, Modal, Tabs, Badge, Table, Toast).

---

## Interações e Fluxos
- Criar/Editar: em `/agenda/novo` e `/agenda/[id]/editar` (página ou Modal acessível da grade). `upsertEvent` persiste localmente.
- Remover: ação em editar → `deleteEvent` (com confirmação).
- Deep‑links: se evento tiver `related.cnj`, link para `/processos/[cnj]`; se `related.clientId`, link para `/clientes/[id]`.
- Filtros: combináveis e aplicados client‑side (em `getAgendaMerged()` + filtros locais).
- Navegação de semana:
  - “Hoje” centraliza na semana corrente.
  - “Anterior/Próxima” deslocam em ±7 dias.

---

## Notificações (Mock)
Integração com `lib/notify-store.ts`:
- Gatilho manual: botão “Gerar lembrete agora” no detalhe/edição do evento cria notificação mock (canal web) com `addNotification()`.
- Gatilho automático (simulado): ao carregar `/agenda`, calcular eventos com `reminders` dentro de `N` minutos a partir de “agora” e oferecer botão “Gerar lembretes pendentes”.
- Preferências: reutilizar `/config/notificacoes` para canais, exibir aviso se canal web estiver desativado.

Mensagem sugerida de alerta:
- Título: `Lembrete: {title}`
- Mensagem: `{owner} • {inicio} — {location || 'sem local'}`
- Canal: `web` (mock); status inicial `novo`.

---

## Impressão
Rota: `/agenda/imprimir`
- Layout com colunas de dias e linhas de horário (grade densa). Oculta sidebar/navbar (usar classe `presentation` e CSS `@media print`).
- Cabeçalho com período (ex.: “Agenda semanal — 21–27/10/2025”).
- Botões “Imprimir” (chama `window.print()`) e “Voltar”.

CSS:
- Utilizar classes utilitárias existentes; adicionar bloco para `@media print` se necessário (esconder elementos funcionais, otimizar contraste e fontes).

---

## Dados Mock — Semente
Criar `apps/web/mocks/agenda.json` com 12–20 eventos variados:
- Diferentes `type` (audiência, reunião, prazo, tarefa, outro).
- Distribuição entre manhã/tarde; alguns overlaps; eventos multi‑hora.
- Alguns com `related.cnj` e outros com `related.clientId` para demonstrar deep‑link.
- `status` mistos (confirmado, previsto, concluído, cancelado).
- `reminders` (ex.: [60, 15]).

Endpoints Next correspondentes:
- `apps/web/app/api/mock/agenda/route.ts` (lista completa)
- `apps/web/app/api/mock/agenda/[id]/route.ts` (por id)

---

## Integração ao Shell
- Navbar: adicionar link “Agenda”.
- Breadcrumbs: exibir trilha (Agenda / Semana corrente / Dia selecionado / Editar…).
- Guard: rotas da agenda respeitam `AuthGuard` (como demais).

---

## Acessibilidade & i18n
- Navegação por teclado na grade (setas movem o foco). Enter abre o evento.
- Labels claros para leitores de tela (título/horário/dia).
- Datas/horas formatadas em `pt-BR`; timezone do browser.

---

## Critérios de Aceite (Módulo de Agenda)
- [ ] `/agenda` exibe semana com eventos mock e filtros funcionais.
- [ ] `/agenda/dia` lista eventos do dia com horários e status.
- [ ] É possível criar/editar/remover eventos (persistência local) e o resultado aparece na grade.
- [ ] Notificações mock podem ser geradas (manual/“pendentes”) e aparecem em `/notificacoes`.
- [ ] `/agenda/imprimir` gera página de impressão legível, com grade semanal.
- [ ] Deep‑links para processos/clientes funcionam quando presentes.
- [ ] UI responsiva, com estados vazios e sem erros de navegação/JS.

---

## Checklist de Implementação
1) Dados & API
- [ ] Criar `apps/web/mocks/agenda.json` (12–20 eventos)
- [ ] Endpoints: `GET /api/mock/agenda` e `GET /api/mock/agenda/[id]`
- [ ] Store local: `apps/web/lib/agenda-store.ts` com overrides/deleted

2) Páginas & Componentes
- [x] `/agenda` (semana): `AgendaWeekGrid`, `AgendaFilters`, `EventCard`, `MiniMonthPicker`
- [x] `/agenda/dia` (lista): `AgendaDayList`
- [x] `/agenda/novo` e `/agenda/[id]/editar`: `AgendaForm` (Modal ou página)
- [x] Link “Agenda” na Navbar; breadcrumbs/contexto

3) Notificações (mock)
- [ ] Botão “Gerar lembrete agora” (detalhe/edição) → `addNotification`
- [ ] “Gerar lembretes pendentes” na semana/dia (simulação baseada em `reminders`)

4) Impressão
- [ ] `/agenda/imprimir` com cabeçalho, grade e botão `Imprimir`
- [ ] CSS `@media print` e/ou classe `.presentation` para esconder UI não essencial

5) Polimento
- [ ] Estados vazios/skeletons; validação simples em formulário
- [ ] Cores por tipo; badges por status
- [ ] Tooltips/descrições curtas em eventos longos

---

## Roteiro de Teste Manual
- Navegar entre semanas e verificar posicionamento dos eventos.
- Criar 2–3 eventos com mesmo horário (overlap) e conferir visual.
- Criar evento com `related.cnj` e abrir o processo pelo link.
- Gerar notificação manual e confirmar em `/notificacoes`.
- Abrir `/agenda/imprimir`, conferir layout, acionar `Imprimir`.

---

## Extensões Futuras (pós‑protótipo)
- Recorrência (RRULE), arrastar/soltar (drag) e redimensionar na grade.
- Integração real com calendário externo (ICS/CalDAV/Google Calendar).
- Lembretes reais por e‑mail/WhatsApp com preferências por usuário.

## Checklist de Implementação
- [x] Mocks & Endpoints
  - [x] Criar `apps/web/mocks/agenda.json` com 12–20 eventos variados (tipos, horários, overlaps, relacionados, status, reminders).
  - [x] Adicionar `GET /api/mock/agenda` (lista) e `GET /api/mock/agenda/[id]` (detalhe).
  - [x] Implementar store local `apps/web/lib/agenda-store.ts` com: `fetchBaseAgenda`, `getAgendaMerged`, `getEventsInRange`, `getEvent`, `upsertEvent`, `deleteEvent` (overrides/deleted em `localStorage`).

- [x] Navegação & Guardas
  - [x] Incluir link “Agenda” na Navbar e breadcrumbs em páginas da agenda.
  - [x] Garantir proteção por `AuthGuard` em todas as rotas da agenda.

- [ ] Páginas (App Router)
- [x] `/agenda` (visão semanal) com grade e filtros.
- [x] `/agenda/dia` (lista do dia) com horários e status.
- [x] `/agenda/novo` (criação) com validação básica dos campos.
- [x] `/agenda/[id]/editar` (edição/remoção) com confirmação de exclusão.
- [ ] `/agenda/imprimir` (layout de impressão) com cabeçalho do período e botão `Imprimir`.
 - [x] `/agenda/imprimir` (layout de impressão) com cabeçalho do período e botão `Imprimir`.

- [ ] Componentes de UI
  - [x] `AgendaWeekGrid` (colunas seg‑dom, linhas por hora; posicionar eventos e tratar overlaps simples).
  - [x] `AgendaDayList` (lista cronológica; separadores por hora).
  - [x] `EventCard` (título, horário, tipo/status com cores e badges; tooltip para textos longos).
  - [x] `AgendaFilters` (prev/hoje/next, seletor de owner/tipo, busca `q`, botões “Novo” e “Imprimir”).
  - [x] `AgendaForm` (título, início/fim, tipo, local, owner, related CNJ/cliente, reminders, status, notas).
  - [x] `MiniMonthPicker` (mudar semana corrente; sem libs externas).
  - [x] Skeletons/estados vazios nas visões semana/dia.

- [ ] Integrações (mock)
  - [x] Deep‑links: se `related.cnj`, link para `/processos/[cnj]`; se `related.clientId`, link para `/clientes/[id]`.
  - [x] Notificações: botão “Gerar lembrete agora” (detalhe/edição) chamando `addNotification`.
  - [x] Notificações: “Gerar lembretes pendentes” ao carregar `/agenda` (simulação com base em `reminders`).

- [ ] Impressão
  - [x] CSS `@media print` e uso da classe `.presentation` para ocultar navbar/sidebar e otimizar contraste.
  - [x] Botões “Imprimir” (chamar `window.print()`) e “Voltar”.

- [ ] Acessibilidade & i18n
  - [x] Navegação por teclado na grade (setas movem foco; Enter abre evento).
  - [x] Labels/aria para leitores de tela (título/horário/dia) nos cartões.
  - [x] Datas/horas formatadas em `pt-BR` usando timezone do browser.

- [ ] Critérios de Aceite
  - [x] Semana exibe eventos mock e filtros funcionam.
  - [x] Dia lista eventos com horários e status.
  - [x] Criar/editar/remover reflete na grade (persistência local).
  - [x] Notificações mock aparecem em `/notificacoes` após gatilhos.
  - [x] Impressão semanal legível em `/agenda/imprimir`.
  - [x] Deep‑links para processos/clientes funcionam.
  - [x] UI responsiva, sem erros JS em navegação comum.

- [ ] Roteiro de Teste Manual
  - [ ] Navegar semanas e validar posicionamento.
  - [ ] Criar eventos sobrepostos e revisar render.
  - [ ] Criar evento com `related` e abrir deep‑link.
  - [ ] Gerar lembrete e confirmar em `/notificacoes`.
  - [ ] Imprimir a agenda semanal e avaliar layout.
