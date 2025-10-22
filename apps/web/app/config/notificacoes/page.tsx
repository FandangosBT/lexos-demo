"use client"
import * as React from 'react'

type Prefs = {
  channels: { email: boolean; whatsapp: boolean; web: boolean }
  schedule: { dailyDigest: boolean; quietHours: { enabled: boolean; from: string; to: string } }
}

const KEY = 'lexos_demo_notify_prefs_v1'

function parse<T>(raw: string | null, fallback: T): T { try { return raw ? JSON.parse(raw) as T : fallback } catch { return fallback } }

async function loadBase(): Promise<Prefs> {
  const r = await fetch('/api/mock/preferences', { cache: 'no-store' })
  return await r.json()
}

export default function PrefNotificacoesPage() {
  const [prefs, setPrefs] = React.useState<Prefs | null>(null)
  const [saved, setSaved] = React.useState(false)

  React.useEffect(() => {
    const local = parse<Prefs | null>(localStorage.getItem(KEY), null)
    if (local) setPrefs(local)
    else loadBase().then(setPrefs)
  }, [])

  function save() {
    if (!prefs) return
    localStorage.setItem(KEY, JSON.stringify(prefs))
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  if (!prefs) return <main className="p-6">Carregando...</main>

  return (
    <main className="max-w-2xl card p-6 mx-auto space-y-4">
      <h1 className="text-xl font-semibold">Preferências de Notificações</h1>
      <section>
        <h2 className="font-medium mb-2">Canais</h2>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={prefs.channels.email} onChange={(e)=>setPrefs({...prefs, channels: {...prefs.channels, email: e.target.checked}})} /> E‑mail</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={prefs.channels.whatsapp} onChange={(e)=>setPrefs({...prefs, channels: {...prefs.channels, whatsapp: e.target.checked}})} /> WhatsApp</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={prefs.channels.web} onChange={(e)=>setPrefs({...prefs, channels: {...prefs.channels, web: e.target.checked}})} /> Notificação Web</label>
      </section>
      <section>
        <h2 className="font-medium mb-2">Agendamento</h2>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={prefs.schedule.dailyDigest} onChange={(e)=>setPrefs({...prefs, schedule: {...prefs.schedule, dailyDigest: e.target.checked}})} /> Enviar resumo diário</label>
        <div className="mt-2 space-y-2">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={prefs.schedule.quietHours.enabled} onChange={(e)=>setPrefs({...prefs, schedule: {...prefs.schedule, quietHours: {...prefs.schedule.quietHours, enabled: e.target.checked}}})} /> Silenciar em horário noturno</label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-sm">De</label>
              <input className="w-full rounded border px-3 py-2" value={prefs.schedule.quietHours.from} onChange={(e)=>setPrefs({...prefs, schedule: {...prefs.schedule, quietHours: {...prefs.schedule.quietHours, from: e.target.value}}})} />
            </div>
            <div>
              <label className="text-sm">Até</label>
              <input className="w-full rounded border px-3 py-2" value={prefs.schedule.quietHours.to} onChange={(e)=>setPrefs({...prefs, schedule: {...prefs.schedule, quietHours: {...prefs.schedule.quietHours, to: e.target.value}}})} />
            </div>
          </div>
        </div>
      </section>
      <div>
        <button onClick={save} className="rounded bg-gray-900 text-white px-4 py-2">Salvar preferências</button>
        {saved && <span className="text-sm ml-2">Salvo!</span>}
      </div>
    </main>
  )
}

