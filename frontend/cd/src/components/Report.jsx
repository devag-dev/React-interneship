import { useEffect, useMemo, useState } from 'react'
import { getReportData } from '../api.js'

const ROLE_COLORS = {
  admin:     'bg-amber-100 text-amber-700',
  moderator: 'bg-violet-100 text-violet-700',
  user:      'bg-emerald-100 text-emerald-700',
}

function Badge({ role }) {
  const cls = ROLE_COLORS[(role || '').toLowerCase()] || 'bg-stone-100 text-stone-500'
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${cls}`}>
      {role || 'unknown'}
    </span>
  )
}

export default function Report() {
  const [users, setUsers]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  const fetchUsers = async () => {
    setLoading(true); setError(null)
    try {
      const res = await getReportData()
      setUsers(res.data || [])
    } catch (e) {
      setError(e.response?.data?.message || e.message || 'Failed to load data')
    } finally { setLoading(false) }
  }

  useEffect(() => { fetchUsers() }, [])

  const stats = useMemo(() => {
    const count = (type) => users.filter(u => (u.user_type || '').toLowerCase() === type).length
    return { total: users.length, admins: count('admin'), users: count('user'), mods: count('moderator') }
  }, [users])

  const STAT_CARDS = [
    { label: 'Total Users', value: stats.total,  icon: '👥', color: 'from-amber-400 to-orange-500' },
    { label: 'Admins',      value: stats.admins, icon: '🛡️', color: 'from-sky-400 to-blue-500' },
    { label: 'Users',       value: stats.users,  icon: '🙂', color: 'from-emerald-400 to-teal-500' },
    { label: 'Moderators',  value: stats.mods,   icon: '⚡', color: 'from-violet-400 to-purple-500' },
  ]

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Header */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-700">
            📊 Report
          </span>
          <h1 className="font-display mt-2 text-3xl font-bold text-stone-900">Users Overview</h1>
          <p className="mt-1 text-stone-500">Live data fetched from your backend database.</p>
        </div>
        <button
          onClick={fetchUsers}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-amber-500/30 transition hover:bg-amber-600 hover:scale-105 disabled:opacity-50"
        >
          {loading ? '⏳ Loading…' : '🔄 Refresh'}
        </button>
      </section>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {STAT_CARDS.map((s, i) => (
          <div
            key={s.label}
            className={`animate-fade-up relative overflow-hidden rounded-3xl bg-gradient-to-br ${s.color} p-5 text-white shadow-lg`}
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="absolute -right-3 -top-3 text-4xl opacity-20">{s.icon}</div>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-80">{s.label}</p>
            <p className="mt-2 font-display text-4xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Error */}
      {error && !loading && (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-600 animate-fade-in">
          ⚠️ {error}
        </div>
      )}

      {/* Table */}
      <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
        <div className="border-b border-stone-100 px-6 py-4">
          <h2 className="font-display font-bold text-stone-800">All Users</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50 text-xs uppercase tracking-widest text-stone-400">
                <th className="px-5 py-3 text-left">ID</th>
                <th className="px-5 py-3 text-left">Full Name</th>
                <th className="px-5 py-3 text-left">Email</th>
                <th className="px-5 py-3 text-left">Role</th>
                <th className="px-5 py-3 text-left">Created</th>
                <th className="px-5 py-3 text-left">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-5 py-12 text-center text-stone-400">
                    <div className="flex flex-col items-center gap-3">
                      <span className="animate-spin text-3xl">⏳</span>
                      <span>Loading backend data…</span>
                    </div>
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-5 py-12 text-center text-stone-400">
                    No users found yet. Add some in the Admin panel!
                  </td>
                </tr>
              ) : (
                users.map((u, i) => (
                  <tr
                    key={u.id}
                    className="animate-slide-in transition hover:bg-amber-50/50"
                    style={{ animationDelay: `${i * 0.04}s` }}
                  >
                    <td className="px-5 py-4 font-mono text-xs text-stone-400">#{u.id ?? '-'}</td>
                    <td className="px-5 py-4 font-semibold text-stone-800">{u.fullname || '—'}</td>
                    <td className="px-5 py-4 text-stone-600">{u.email || '—'}</td>
                    <td className="px-5 py-4"><Badge role={u.user_type} /></td>
                    <td className="px-5 py-4 text-stone-400">{u.created_at ? new Date(u.created_at).toLocaleDateString() : '—'}</td>
                    <td className="px-5 py-4 text-stone-400">{u.updated_at ? new Date(u.updated_at).toLocaleDateString() : '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
