"use client"
import * as React from 'react'

export function Coach({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="card relative max-w-2xl w-[90%] p-6 bg-white dark:bg-gray-900">
        <h3 className="text-lg font-semibold mb-2">Guia rápido de demonstração</h3>
        <ol className="list-decimal list-inside space-y-2 text-sm">
          <li>Home: use as Ações rápidas para acessar Cliente, Processo e Busca por CNJ.</li>
          <li>Clientes: cadastre/edite e veja processos relacionados na página do cliente.</li>
          <li>Processos: crie um novo processo ou abra um existente e veja a timeline, comentários e anexos.</li>
          <li>Buscar CNJ: faça uma consulta real; se houver CAPTCHA, use “Ver exemplo”.</li>
          <li>Notificações: gere um alerta com o simulador e marque como lido.</li>
          <li>Dashboard: revise os KPIs e gráficos gerados via dados mockados.</li>
        </ol>
        <div className="mt-4 flex justify-end">
          <button onClick={onClose} className="rounded bg-gray-900 text-white px-4 py-2">Entendi</button>
        </div>
      </div>
    </div>
  )
}

