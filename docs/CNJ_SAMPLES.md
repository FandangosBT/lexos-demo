# CNJs "amigáveis" para demonstração

Defina 2–3 CNJs reais, não sigilosos, que retornem página pública no TJSP e não apresentem CAPTCHA com frequência no seu ambiente de demo.

Sugestões de preparação:
- Valide previamente no e-SAJ/TJSP a página pública do processo.
- Teste no ambiente do scraper (localhost) em horários diferentes.
- Tenha plano B (outro CNJ) caso haja CAPTCHA ou instabilidade.

Exemplos (substitua por números reais no dia da apresentação):
- 0000000-00.0000.0.00.0000 — [substituir]
- 1111111-11.2019.8.26.0100 — [substituir]
- 2222222-22.2021.8.26.0001 — [substituir]

Como configurar o sample da UI:
- Ajuste `NEXT_PUBLIC_DEMO_CNJ_SAMPLE` em `apps/web/.env.local`
- Reinicie o serviço web (`npm run -w @lexos/web dev`)

Dica de apresentação:
- Mostre uma consulta real com um dos CNJs acima; se houver CAPTCHA, use o botão “Simular CAPTCHA” e carregue o exemplo mockado.

