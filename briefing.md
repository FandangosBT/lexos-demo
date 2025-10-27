# LexOS™ — Briefing Comercial (Protótipo)

## Visão Geral
O LexOS™ é um sistema operacional jurídico orientado à produtividade. Centraliza clientes, processos, movimentações e notificações em uma interface única, moderna e responsiva. O protótipo atual foi desenhado para demonstração comercial com dados mockados e fluxo de busca por CNJ em modo demo, evidenciando a experiência e o valor proposto.

## Público‑Alvo
- Escritórios de advocacia de pequeno e médio porte (até ~15 profissionais)
- Sócios/gestores e equipes de Operações Jurídicas focadas em eficiência

## Proposta de Valor
- Reduzir tempo de acompanhamento processual e organização de informações
- Unificar visão de clientes, processos e movimentações em um único painel
- Notificar o time sobre eventos relevantes, com preferências por canal

## Funcionalidades Principais
- Acesso & Segurança (mock)
  - Login/registro, recuperação e 2FA simulada
  - Perfis: administrador, advogado, estagiário (RBAC leve na UI)
  - Guarda de rotas (somente áreas autorizadas), seletor de escritório (multi‑tenant mock)

- Home & Navegação
  - Ações rápidas (Quick Actions): “Cadastrar cliente”, “Novo processo”, “Buscar CNJ”
  - Guia interativo (coach) para roteiro de demonstração
  - Modo apresentação (oculta banners/hints) e tema claro/escuro

- CRM Jurídico (mock)
  - Lista de clientes com filtros (área/responsável), busca por nome/documento
  - Paginação, ordenação e exportação CSV
  - Cadastro/edição de clientes (PF/PJ) e detalhe com processos relacionados

- Processos (mock + CNJ em modo demo)
  - Cadastro de processo com máscara e validação do CNJ
  - Lista com status (Em andamento, Encerrado, Aguardando movimentação)
  - Detalhe por processo com abas: Dados, Movimentações (timeline com marcação “novo”), Comentários (mock) e Anexos (mock)
  - Associação cliente ↔ processo (links e seleção no formulário)

- Busca por CNJ no TJSP (modo demo)
  - Endpoint de busca em modo demo por padrão (produção) — retorna “captcha_required” e orienta usar “Ver exemplo”
  - Preferências de consulta (mock): uso de cache e TTL
  - Histórico recente com reuso de resultados (localStorage)

- Alertas & Notificações (mock)
  - Centro de notificações com filtro por status (novo, lido, falho)
  - Simulador “Gerar alerta” (define CNJ, tipo, canal e mensagem)
  - Preferências por usuário: canais (web/e‑mail/WhatsApp), resumo diário e horário silencioso (persistência local)

- Dashboard & Métricas (mock)
  - KPIs: total de clientes, processos, tempo médio (dias), novas movimentações na semana
  - Gráficos (SVG) de processos por área (barras/pizza) e movimentações por semana (linha)
  - Ranking de clientes por atividade

- Auditoria & Compliance (mock)
  - Página de auditoria com registros (view/export simulado)
  - Aviso legal e selo “Acesso restrito (demo)” nas páginas de dados

- Configurações do Escritório (mock)
  - Geral (branding: nome e logomarca via URL)
  - Usuários e papéis (alteração de papel com persistência local)
  - Integrações (campos para Brevo e Evolution API)
  - Preferências: link para configurações de notificações

## Roteiro de Demonstração (sugerido)
1) Entrar com usuário demo (admin) e visitar o Dashboard (KPI + gráficos)
2) Abrir Clientes → filtros/busca → exportar CSV → detalhar cliente
3) Abrir Processos → novo processo (máscara CNJ) → detalhar (timeline, comentários, anexos)
4) Buscar CNJ → em produção retorna “captcha_required” → clicar “Ver exemplo”
5) Notificações → gerar alerta → marcar como lido → ajustar preferências
6) Auditoria → revisar logs mockados; Legal → revisar termos/privacidade (demo)

## Limitações do Protótipo (Transparência)
- Sem persistência em servidor (dados mantidos localmente para a demo)
- Scraper TJSP desativado em produção; fluxo demonstrado via “Ver exemplo”
- Sem RLS/segurança avançada; sem billing; sem anexos reais (apenas metadados/links)

## Roadmap Pós‑MVP (PRD)
- Integração com outros tribunais (TRF3, TJMG, TJPR)
- Copiloto Jurídico (IA) para análise de petições/jurisprudência
- Gestão financeira (honorários, boletos, relatórios)
- Assinatura digital e workflow de petições
- App mobile (React Native/Flutter)


