export const dynamic = 'force-static'

export default function LegalPage() {
  return (
    <main className="prose prose-sm max-w-none">
      <h1>Aviso Legal — Protótipo/Demonstração</h1>
      <p>Este protótipo é destinado exclusivamente para demonstração a potenciais clientes.</p>
      <ul>
        <li>Consulta realizada apenas a processos públicos e não sigilosos do TJSP.</li>
        <li>Dados coletados são usados apenas em caráter demonstrativo e não são armazenados de forma permanente.</li>
        <li>O uso deve respeitar a LGPD e a Lei 11.419/2006.</li>
        <li>A automação pode estar sujeita a limitações técnicas (CAPTCHA/bloqueios).</li>
      </ul>
      <p>Para demonstrações, recomenda-se baixo volume de consultas e execução do scraper em ambiente controlado.</p>

      <h2>Termos de Uso (Demo)</h2>
      <p>Ao utilizar este protótipo, você concorda que o uso é restrito à avaliação do produto, sem responsabilidade por disponibilidade, precisão contínua dos dados ou adequação a propósitos legais.</p>

      <h2>Privacidade (Demo)</h2>
      <p>Não coletamos dados pessoais além do necessário para simulação (ex.: e‑mail de login fake). Não há armazenamento persistente em servidores; dados locais podem ficar no seu navegador (localStorage) até serem limpos.</p>
    </main>
  )
}
