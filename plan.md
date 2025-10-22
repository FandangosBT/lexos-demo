# Plano de Implementação do MVP – LexOS™ (Checklist)

Guia prático de execução do MVP descrito em `PRD.md`. Marque cada item ao concluir. Estruture as entregas por semana conforme o cronograma sugerido.

## 0) Decisões e Preparação
- [ ] Validar escopo do MVP conforme `PRD.md` (sem cortes críticos)
- [ ] Escolher stack de Frontend: Next.js (recomendado) ou WeWeb
- [ ] Confirmar Backend: Node.js (Express) ou Supabase Functions
- [ ] Confirmar DB: PostgreSQL com estratégia multi-tenant por escritório
- [ ] Definir domínio e ambientes: `dev`, `staging`, `prod`
- [ ] Criar repositório Git e política de branches (`main`, `develop`, `release/*`)
- [ ] Configurar CI/CD simples (build, lint, testes, deploy)
- [ ] Mapear chaves/segredos: Supabase, Brevo, Evolution API, SMTP, JWT

## 1) Banco de Dados e Multi-Tenant
- [ ] Definir diagrama lógico (entidades e relacionamentos)
  - [ ] `tenants` (escritórios)
  - [ ] `users` (perfil, papel, tenant_id)
  - [ ] `clients` (PF/PJ, contatos, tenant_id)
  - [ ] `cases` (casos/assuntos; opcional se for usar somente `processes`)
  - [ ] `processes` (nº CNJ, cliente_id, advogado_responsavel_id, status)
  - [ ] `process_movements` (data, descrição, fonte, process_id)
  - [ ] `attachments` (metadados; armazenamento externo)
  - [ ] `notifications` (tipo, destino, status, logs)
  - [ ] `jobs`/`scrape_queue` (fila p/ scraping e fallback CAPTCHA)
- [ ] Criar migrações SQL (DDL) versionadas
- [ ] Implementar RLS (Row-Level Security) por `tenant_id`
- [ ] Índices essenciais (nº CNJ, chaves estrangeiras, datas)
- [ ] Semear dados mínimos para desenvolvimento

## 2) Autenticação e Acesso (Módulo 1)
- [ ] Configurar Supabase Auth (e-mail/senha) com JWT
- [ ] Mapear papéis: administrador, advogado, estagiário
- [ ] Fluxos: registro, login, recuperação de senha
- [ ] 2FA opcional (feature flag)
- [ ] Vincular usuário ao `tenant` no onboarding
- [ ] Middleware de autorização no Backend/Edge Functions
- [ ] Guards no Frontend (rotas privadas por papel)

## 3) CRM Jurídico (Módulo 2)
- [ ] UI de cadastro de clientes (PF/PJ)
- [ ] Campos: nome, CPF/CNPJ, telefone, e-mail, área jurídica, responsável
- [ ] Lista/pesquisa/edição de clientes
- [ ] Dashboard simples: clientes ativos/inativos
- [ ] Associação cliente → processo

## 4) Processos (Módulo 3)
- [ ] Formulário para cadastro do nº CNJ (validação de formato)
- [ ] Associação a cliente e advogado responsável
- [ ] Visualização com histórico de movimentações
- [ ] Status automático: Em andamento / Encerrado / Aguardando movimentação
- [ ] Upload/links de anexos (metadados no DB)

## 5) Consulta ao TJSP – Scraping Ético (Módulo 4)
- [ ] Escolher ferramenta: Playwright (recomendado) ou Puppeteer
- [ ] Implementar scraper headless com delay e user-agent rotativo
- [ ] Input: nº CNJ; Output: tribunal, comarca, vara, partes, advogados, andamentos, última atualização
- [ ] Normalizar e persistir em PostgreSQL
- [ ] Implementar cache local p/ reduzir requisições repetidas
- [ ] Agendador (cron) para atualização 1x/dia por processo
- [ ] Detecção de CAPTCHA → enfileirar em `scrape_queue` p/ tratamento manual
- [ ] Tratamento de erros, retries exponenciais e circuit breaker simples
- [ ] Logs de scraping (sucesso, falha, latência)
- [ ] Revisar conformidade legal: somente processos públicos (não sigilosos)

## 6) Alertas e Notificações (Módulo 5)
- [ ] Detectar nova movimentação/mudança de status
- [ ] Integração E-mail (Brevo API)
- [ ] Integração WhatsApp (Evolution API)
- [ ] Notificação web (in-app)
- [ ] Preferências por usuário (canais e frequência)
- [ ] Logs de entrega e histórico por notificação

## 7) Dashboard e Métricas (Módulo 6)
- [ ] KPIs: processos ativos por área, tempo médio de tramitação
- [ ] Número de movimentações novas/semana
- [ ] Ranking de clientes e casos mais ativos
- [ ] Gráficos responsivos e filtros por período/área

## 8) Segurança e Compliance
- [ ] HTTPS/TLS em todos os ambientes
- [ ] RLS por `tenant_id` em todas as tabelas com dados do cliente
- [ ] Hash de senhas com bcrypt (se gerenciadas no app)
- [ ] Políticas de acesso e trilhas de auditoria (logs)
- [ ] Revisão LGPD e Lei 11.419/2006 (termos e consentimentos)
- [ ] Backup e retenção de dados (RPO/RTO mínimos)

## 9) Infraestrutura, Deploy e Observabilidade
- [ ] Frontend em Vercel (ou alternativa) com ambientes separados
- [ ] Backend em Railway/VPS (ou Supabase Functions)
- [ ] Dockerizar serviços quando aplicável
- [ ] Variáveis de ambiente seguras (Vault/Secrets)
- [ ] Monitoramento de logs (p.ex. Logtail/Datadog/ELK)
- [ ] Alertas de erro (Sentry) e saúde do scraping

## 10) Testes e Qualidade
- [ ] Testes unitários (validação CNJ, parsing do scraper)
- [ ] Testes de integração (API + DB + RLS)
- [ ] Testes e2e básicos (login, cadastro cliente, cadastro processo, scraping, notificação)
- [ ] Critérios de aceite por módulo definidos e validados

## 11) Métricas de Sucesso (PRD)
- [ ] Tempo médio de consulta automatizada < 8s
- [ ] Precisão do scraping (sem falha) > 90%
- [ ] Redução de tempo manual > 60%
- [ ] Retenção 30 dias > 70%
- [ ] Conversão teste → assinatura > 20%

## 12) Cronograma Sugerido (Checklist por Semana)
### Semana 1 – DB + Autenticação
- [ ] Modelagem e migrações do DB
- [ ] RLS e políticas por tenant
- [ ] Supabase Auth + JWT
- [ ] Guards/ACL no Front e Back

### Semana 2 – CRM + Processos
- [ ] CRUD de clientes
- [ ] CRUD de processos com validação CNJ
- [ ] Associação cliente ↔ processo
- [ ] Dashboard clientes ativos/inativos

### Semana 3 – Scraper + Persistência
- [ ] Scraper TJSP (headless, delay, UA rotation)
- [ ] Normalização e persistência
- [ ] Agendamento diário (cron)
- [ ] Logs e tratamento de erros/CAPTCHA

### Semana 4 – Notificações + Dashboard
- [ ] Integração Brevo (e-mail)
- [ ] Integração Evolution API (WhatsApp)
- [ ] Preferências por usuário
- [ ] Dashboard e KPIs do PRD

### Semana 5 – Testes + Deploy + Validação
- [ ] Bateria de testes (unit, int, e2e)
- [ ] Deploy (Vercel + VPS/Railway)
- [ ] Observabilidade e alertas
- [ ] Validação com escritório parceiro e ajustes

## 13) Go-Live e Pós-Lançamento
- [ ] Checagem de segurança final e pentest leve
- [ ] Plano de rollback e comunicação
- [ ] Onboarding guiado (walkthrough) e FAQ básica
- [ ] Coleta de feedback e roadmap de melhorias

## 14) Backlog Pós-MVP (do PRD)
- [ ] Integração com outros tribunais (TRF3, TJMG, TJPR)
- [ ] Copiloto Jurídico (IA) para análise de petições/jurisprudência
- [ ] Gestão financeira (honorários, boletos, relatórios)
- [ ] Assinatura digital e workflow de petições
- [ ] App mobile (React Native ou Flutter)

---

Observação: Itens marcados como “opcional” podem ser ativados via feature flags para facilitar o MVP e expansão futura.

