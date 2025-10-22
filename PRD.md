# 🧾 Product Requirements Document (PRD)

## **Produto:** LexOS™ – Sistema Operacional Jurídico Inteligente

## **Versão:** MVP v1.0

## **Responsável:** [Seu nome ou empresa]

## **Data:** Outubro/2025

---

## 🎯 1. Visão Geral

O **LexOS™** é um sistema de gestão jurídica inteligente, criado para centralizar informações de clientes, processos, documentos e finanças em um único ambiente.
Seu diferencial inicial é o **módulo de consulta automática ao TJSP**, que permite acompanhar movimentações processuais públicas sem depender de digitação manual ou acesso individual ao e-SAJ.

O MVP visa validar a automação de acompanhamento processual e o ganho de produtividade de escritórios de advocacia de até 15 colaboradores.

---

## 🧩 2. Objetivos do MVP

* Automatizar a **consulta de processos no TJSP** (públicos e não sigilosos).
* Criar um **CRM jurídico básico** para gestão de clientes e casos.
* Gerar **alertas automáticos** quando houver novas movimentações.
* Validar a **viabilidade técnica e comercial** do modelo SaaS jurídico.

---

## 🧱 3. Arquitetura de Módulos

### **Módulo 1 – Autenticação e Acesso**

**Objetivo:** permitir acesso multiusuário com controle de permissões.
**Funcionalidades:**

* Login e registro de usuários (JWT / Supabase Auth).
* Perfis: administrador, advogado, estagiário.
* Recuperação de senha e 2FA opcional.
* Controle de escritório (multi-tenant).

---

### **Módulo 2 – CRM Jurídico**

**Objetivo:** centralizar o cadastro de clientes e casos jurídicos.
**Funcionalidades:**

* Cadastro de cliente (PF/PJ).
* Associação cliente → processo.
* Campos principais: nome, CPF/CNPJ, telefone, e-mail, área jurídica, responsável.
* Dashboard com resumo de clientes ativos e inativos.

---

### **Módulo 3 – Processos**

**Objetivo:** permitir o registro e acompanhamento dos processos jurídicos.
**Funcionalidades:**

* Cadastro manual do número do processo (CNJ format: 0000000-00.0000.0.00.0000).
* Associação a cliente e advogado responsável.
* Histórico de movimentações, anexos e status.
* Tag automático: "Em andamento", "Encerrado", "Aguardando movimentação".

---

### **Módulo 4 – Consulta ao TJSP (Scraping Ético)**

**Objetivo:** automatizar a busca e atualização de dados públicos do TJSP.
**Descrição Técnica:**

* Base: [https://esaj.tjsp.jus.br/cpopg/open.do](https://esaj.tjsp.jus.br/cpopg/open.do)
* Método: scraping via **Playwright / Puppeteer headless** com delay e user-agent rotativo.
* Entrada: número CNJ do processo.
* Saída (dados estruturados):

  * Tribunal / Comarca / Vara
  * Partes e advogados
  * Andamentos (data, descrição, movimentação)
  * Última atualização
* Armazenamento no PostgreSQL.
* Atualização programada: 1x/dia via cron job.
* Cache local para evitar bloqueios.
* Detecção de CAPTCHA → fallback para fila manual.

**Considerações Legais:**

* Apenas processos **não sigilosos**.
* Respeito à LGPD e ao uso público previsto pela Lei 11.419/2006.
* Inserção de cláusula de uso ético no contrato.

---

### **Módulo 5 – Alertas e Notificações**

**Objetivo:** avisar automaticamente quando houver movimentação nova.
**Funcionalidades:**

* Envio de e-mail / WhatsApp / notificação web.
* Parâmetros: nova movimentação, mudança de status, audiência marcada.
* Logs de entrega e histórico.
* Configuração de preferências por usuário.

---

### **Módulo 6 – Dashboard e Métricas**

**Objetivo:** fornecer visão geral da operação.
**Funcionalidades:**

* Gráfico de processos ativos por área jurídica.
* Tempo médio de tramitação.
* Número de movimentações novas por semana.
* Ranking de clientes e casos mais ativos.

---

## ⚙️ 4. Requisitos Técnicos

| Camada         | Tecnologia                                    |
| -------------- | --------------------------------------------- |
| Frontend       | React + Next.js (ou WeWeb no-code MVP)        |
| Backend        | Node.js + Express / Supabase Functions        |
| Banco de Dados | PostgreSQL (multi-tenant por escritório)      |
| Scraper        | Puppeteer (headless, delay controlado)        |
| Infraestrutura | Vercel (frontend) + Railway/VPS (backend)     |
| Notificações   | Brevo API (e-mail) + Evolution API (WhatsApp) |
| Autenticação   | Supabase Auth com JWT                         |
| Deploy         | Docker + CI/CD simplificado                   |

---

## 🤖 5. Futuras Expansões (pós-MVP)

1. **Integração com outros tribunais (TRF3, TJMG, TJPR)**
2. **Copiloto Jurídico (IA):** análise de petições e jurisprudência.
3. **Gestão financeira (honorários, boletos, relatórios)**
4. **Assinatura digital e workflow de petições**
5. **App mobile (React Native ou Flutter)**

---

## 💰 6. Modelo de Negócio (para testes)

| Item                             | Valor sugerido           |
| -------------------------------- | ------------------------ |
| Setup inicial                    | R$ 1.800                 |
| Mensalidade (até 10 usuários)    | R$ 550                   |
| Usuário extra                    | R$ 40/mês                |
| Consultas automáticas adicionais | R$ 0,05 por processo/dia |
| Add-on IA (futuro)               | R$ 250/mês               |

---

## 🔐 7. Requisitos de Segurança e Compliance

* Criptografia em trânsito (HTTPS/TLS).
* RLS (Row-Level Security) por tenant.
* Logs de acesso a dados de processos.
* Armazenamento de dados sensíveis com hash (bcrypt).
* Conformidade com LGPD e Lei 11.419/2006.

---

## 📈 8. Métricas de Sucesso do MVP

| Indicador                                 | Meta inicial |
| ----------------------------------------- | ------------ |
| Tempo médio de consulta automatizada      | < 8 segundos |
| Precisão de scraping (sem falha)          | > 90%        |
| Redução de tempo manual de acompanhamento | > 60%        |
| Retenção de usuários (30 dias)            | > 70%        |
| Conversão de teste → assinatura           | > 20%        |

---

## 📦 9. Entregas do MVP

* Painel web funcional com login e multiusuário.
* Cadastro de clientes e processos.
* Consulta automática ao TJSP com scraping agendado.
* Dashboard de processos e notificações.
* Deploy operacional (Vercel + VPS).

---

## 🧭 10. Cronograma sugerido

| Etapa    | Duração | Entregável                                         |
| -------- | ------- | -------------------------------------------------- |
| Semana 1 | 5 dias  | Estrutura do banco e autenticação                  |
| Semana 2 | 5 dias  | CRM e módulo de processos                          |
| Semana 3 | 5 dias  | Módulo de scraping e persistência                  |
| Semana 4 | 5 dias  | Notificações e dashboard                           |
| Semana 5 | 3 dias  | Testes, deploy e validação com escritório parceiro |
