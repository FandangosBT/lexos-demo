# Escopo do Protótipo — LexOS™ (Mock + TJSP mínimo)

## Em Escopo
- UI navegável: Home, Clientes (mock), Processos (mock), Busca por CNJ (real)
- Dados mockados para CRM/Processos/Movimentações
- Consulta real ao TJSP por CNJ via serviço dedicado (Playwright)
- Fallback amigável em caso de CAPTCHA (mensagem + sample data)

## Fora de Escopo (Protótipo)
- Multi-tenant robusto e RLS
- Notificações produtivas (e-mail/WhatsApp) e billing
- Segurança avançada (hardening, pentest, RBAC completo)
- Persistência e histórico de scraping em banco
- Gestão financeira, IA Copiloto, mobile

## Premissas de Execução
- Ambientes: execução local ou controlada (para mitigar CAPTCHA/bloqueios)
- Baixo volume de consultas durante a demo (cache e rate limit)
- Sem serverless para o scraper (preferir local/VM/contêiner dedicado)

## Considerações Legais
- Apenas processos públicos/não sigilosos.
- Uso demonstrativo, respeitando LGPD e Lei 11.419/2006.

