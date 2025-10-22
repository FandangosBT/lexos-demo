"use client"
import * as React from 'react'
import { Tabs } from '../../components/ui/tabs'

type Org = { name: string; logoUrl?: string }
type User = { id: string; name: string; email: string; role: 'admin'|'advogado'|'estagiario' }

const ORG_KEY = 'lexos_demo_org_v1'
const USERS_KEY = 'lexos_demo_users_overrides_v1'
const INTEGRATIONS_KEY = 'lexos_demo_integrations_v1'

function parse<T>(raw: string | null, fallback: T): T { try { return raw ? JSON.parse(raw) as T : fallback } catch { return fallback } }

async function loadOrg(): Promise<Org> {
  const local = parse<Org | null>(localStorage.getItem(ORG_KEY), null)
  if (local) return local
  const r = await fetch('/api/mock/org', { cache: 'no-store' })
  return await r.json()
}

async function loadUsers(): Promise<User[]> {
  const override = parse<Record<string, User>>(localStorage.getItem(USERS_KEY), {})
  const r = await fetch('/api/mock/users', { cache: 'no-store' })
  const base: User[] = await r.json()
  const map = new Map<string, User>()
  base.forEach((u) => map.set(u.id, u))
  Object.values(override).forEach((u) => map.set(u.id, u))
  return Array.from(map.values())
}

export default function ConfigPage() {
  const [tab, setTab] = React.useState('geral')
  const [org, setOrg] = React.useState<Org | null>(null)
  const [users, setUsers] = React.useState<User[]>([])
  const [integrations, setIntegrations] = React.useState<{ brevoKey?: string; evolutionUrl?: string; evolutionToken?: string }>({})
  const [saved, setSaved] = React.useState(false)

  React.useEffect(() => {
    loadOrg().then(setOrg)
    loadUsers().then(setUsers)
    try { setIntegrations(parse(localStorage.getItem(INTEGRATIONS_KEY), {})) } catch {}
  }, [])

  function saveOrg() {
    if (!org) return
    localStorage.setItem(ORG_KEY, JSON.stringify(org))
    feedback()
  }
  function saveUsers(u: User) {
    const overrides = parse<Record<string, User>>(localStorage.getItem(USERS_KEY), {})
    overrides[u.id] = u
    localStorage.setItem(USERS_KEY, JSON.stringify(overrides))
    feedback()
  }
  function saveIntegrations() {
    localStorage.setItem(INTEGRATIONS_KEY, JSON.stringify(integrations))
    feedback()
  }
  function feedback() {
    setSaved(true)
    setTimeout(() => setSaved(false), 1200)
  }

  return (
    <main className="space-y-4">
      <h1 className="text-xl font-semibold">Configurações</h1>
      <Tabs tabs={[
        { id: 'geral', label: 'Geral' },
        { id: 'usuarios', label: 'Usuários e Papéis' },
        { id: 'integracoes', label: 'Integrações' },
        { id: 'preferencias', label: 'Preferências' },
      ]} value={tab} onChange={setTab} />

      {tab === 'geral' && (
        <section className="card p-4 grid sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2">
            <label className="text-sm">Nome do escritório</label>
            <input className="w-full rounded border px-3 py-2" value={org?.name || ''} onChange={(e)=> setOrg({ ...(org||{name:''}), name: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm">Logomarca (URL)</label>
            <input className="w-full rounded border px-3 py-2" value={org?.logoUrl || ''} onChange={(e)=> setOrg({ ...(org||{name:''}), logoUrl: e.target.value })} placeholder="https://..." />
          </div>
          <div className="sm:col-span-2">
            <button onClick={saveOrg} className="rounded bg-gray-900 text-white px-4 py-2">Salvar</button>
            {saved && <span className="text-sm ml-2">Salvo!</span>}
          </div>
        </section>
      )}

      {tab === 'usuarios' && (
        <section className="card p-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-2 px-2">Nome</th>
                <th className="text-left py-2 px-2">E-mail</th>
                <th className="text-left py-2 px-2">Papel</th>
                <th className="text-left py-2 px-2">Ações</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b last:border-b-0 border-gray-200 dark:border-gray-700">
                  <td className="py-2 px-2">{u.name}</td>
                  <td className="py-2 px-2">{u.email}</td>
                  <td className="py-2 px-2">
                    <select className="rounded border px-2 py-1" value={u.role} onChange={(e)=>{ const next={...u, role: e.target.value as User['role']}; setUsers((all)=> all.map((x)=> x.id===u.id? next: x)); saveUsers(next) }}>
                      <option value="admin">Administrador</option>
                      <option value="advogado">Advogado</option>
                      <option value="estagiario">Estagiário</option>
                    </select>
                  </td>
                  <td className="py-2 px-2"><span className="muted">—</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {tab === 'integracoes' && (
        <section className="card p-4 grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-sm">Brevo API Key</label>
            <input className="w-full rounded border px-3 py-2" value={integrations.brevoKey || ''} onChange={(e)=> setIntegrations({...integrations, brevoKey: e.target.value})} placeholder="xkeysib-..." />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm">Evolution API (WhatsApp)</label>
            <div className="grid sm:grid-cols-2 gap-2">
              <input className="w-full rounded border px-3 py-2" value={integrations.evolutionUrl || ''} onChange={(e)=> setIntegrations({...integrations, evolutionUrl: e.target.value})} placeholder="https://host:port" />
              <input className="w-full rounded border px-3 py-2" value={integrations.evolutionToken || ''} onChange={(e)=> setIntegrations({...integrations, evolutionToken: e.target.value})} placeholder="TOKEN" />
            </div>
          </div>
          <div className="sm:col-span-2">
            <button onClick={saveIntegrations} className="rounded bg-gray-900 text-white px-4 py-2">Salvar integrações</button>
            {saved && <span className="text-sm ml-2">Salvo!</span>}
          </div>
        </section>
      )}

      {tab === 'preferencias' && (
        <section className="card p-4">
          <p className="text-sm">Gerenciar preferências de notificações em <a className="underline" href="/config/notificacoes">/config/notificacoes</a>.</p>
        </section>
      )}
    </main>
  )
}
