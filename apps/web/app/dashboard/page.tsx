"use client"
import * as React from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card'
import { BarChart } from '../../components/charts/Bar'
import { LineChart } from '../../components/charts/Line'
import { PieChart } from '../../components/charts/Pie'

type Data = {
  totals: { clients: number; processes: number; avgDurationDays: number; newMovementsThisWeek: number }
  processesByArea: { area: string; count: number }[]
  movementsPerWeek: { week: string; count: number }[]
  topClients: { name: string; processes: number; movements: number }[]
}

export default function DashboardPage() {
  const [data, setData] = React.useState<Data | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    fetch('/api/mock/dashboard').then((r)=>r.json()).then(setData).catch((e)=>setError(String(e)))
  }, [])

  if (error) return <main className="p-6">Erro ao carregar dashboard: {error}</main>
  if (!data) return <main className="p-6">Carregando...</main>

  const barData = data.processesByArea.map((d) => ({ label: d.area, value: d.count }))
  const lineData = data.movementsPerWeek.map((d) => ({ label: d.week, value: d.count }))
  const pieData = data.processesByArea.map((d) => ({ label: d.area, value: d.count }))

  return (
    <main className="space-y-6">
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <span className="text-[10px] uppercase tracking-wide bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 rounded px-2 py-1">Acesso restrito (demo)</span>
      </div>

      {/* KPIs */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Card>
          <CardHeader>
            <CardTitle>Clientes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{data.totals.clients}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Processos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{data.totals.processes}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Tempo médio</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{data.totals.avgDurationDays} dias</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Mov. nesta semana</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{data.totals.newMovementsThisWeek}</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-3">
        <Card>
          <CardHeader>
            <CardTitle>Processos por área</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart data={barData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Movimentações por semana</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart data={lineData} />
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-3">
        <Card>
          <CardHeader>
            <CardTitle>Distribuição por área</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <PieChart data={pieData} />
              <ul className="text-sm">
                {data.processesByArea.map((d) => (
                  <li key={d.area}>{d.area}: <strong>{d.count}</strong></li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top clientes (por atividade)</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-2 px-2">Cliente</th>
                  <th className="text-left py-2 px-2">Processos</th>
                  <th className="text-left py-2 px-2">Movimentações</th>
                </tr>
              </thead>
              <tbody>
                {data.topClients.map((c) => (
                  <tr key={c.name} className="border-b last:border-b-0 border-gray-200 dark:border-gray-700">
                    <td className="py-2 px-2">{c.name}</td>
                    <td className="py-2 px-2">{c.processes}</td>
                    <td className="py-2 px-2">{c.movements}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
