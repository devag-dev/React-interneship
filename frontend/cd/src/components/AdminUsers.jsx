import { useEffect, useState } from 'react'
import { getUsers, createUser, updateUser, deleteUser } from '../api.js'

const ROLE_COLORS = {
  admin:     'bg-amber-100 text-amber-700',
  moderator: 'bg-violet-100 text-violet-700',
  user:      'bg-emerald-100 text-emerald-700',
}

const EMPTY = { fullname: '', email: '', password: '', user_type: 'user' }

function InputField({ label, type = 'text', name, value, onChange, placeholder, required }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">{label}{required && ' *'}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-3 focus:ring-amber-400/20 placeholder:text-stone-300"
      />
    </label>
  )
}

export default function AdminUsers() {
  const [users, setUsers]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const [formData, setFormData] = useState(EMPTY)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving]     = useState(false)

  useEffect(() => { fetchUsers() }, [])

  const fetchUsers = async () => {
    setLoading(true); setError(null)
    try { setUsers((await getUsers()).data || []) }
    catch (e) { setError(e.response?.data?.message || e.message || 'Failed to load') }
    finally   { setLoading(false) }
  }

  const handleChange = ({ target: { name, value } }) =>
    setFormData(p => ({ ...p, [name]: value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.fullname || !formData.email || !formData.password) {
      setError('Please fill in all required fields.')
      return
    }
    setSaving(true); setError(null)
    try {
      editingId ? await updateUser(editingId, formData) : await createUser(formData)
      setShowForm(false); setEditingId(null); setFormData(EMPTY)
      await fetchUsers()
    } catch (e) {
      setError(e.response?.data?.error || e.message || 'Failed to save')
    } finally { setSaving(false) }
  }

  const handleEdit = (u) => {
    setEditingId(u.id)
    setFormData({ fullname: u.fullname || '', email: u.email || '', password: '', user_type: u.user_type || 'user' })
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this user? This cannot be undone.')) return
    setLoading(true)
    try { await deleteUser(id); await fetchUsers() }
    catch (e) { setError(e.response?.data?.message || e.message || 'Failed to delete') }
    finally   { setLoading(false) }
  }

  const closeForm = () => { setShowForm(false); setEditingId(null); setError(null); setFormData(EMPTY) }

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Header */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-sky-700">
            ⚙️ Admin
          </span>
          <h1 className="font-display mt-2 text-3xl font-bold text-stone-900">Manage Users</h1>
          <p className="mt-1 text-stone-500">Create, edit and delete user records via your backend API.</p>
        </div>
        <button
          onClick={() => { closeForm(); setShowForm(v => !v) }}
          className={`inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:scale-105
            ${showForm ? 'bg-stone-400 shadow-stone-400/30' : 'bg-sky-500 shadow-sky-500/30 hover:bg-sky-600'}`}
        >
          {showForm ? '✕ Cancel' : '＋ Add User'}
        </button>
      </section>

      {/* Form */}
      {showForm && (
        <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm animate-fade-up">
          <h2 className="font-display text-xl font-bold text-stone-800">
            {editingId ? '✏️ Edit User' : '✨ New User'}
          </h2>

          {error && (
            <div className="mt-4 rounded-2xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm text-rose-600">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
            <InputField label="Full Name" name="fullname" value={formData.fullname} onChange={handleChange} placeholder="Jane Doe" required />
            <InputField label="Email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="jane@example.com" required />
            <InputField label={editingId ? 'New Password' : 'Password'} type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" required />

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">Role</span>
              <select
                name="user_type"
                value={formData.user_type}
                onChange={handleChange}
                className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-3 focus:ring-amber-400/20"
              >
                <option value="user">🙂 User</option>
                <option value="admin">🛡️ Admin</option>
                <option value="moderator">⚡ Moderator</option>
              </select>
            </label>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:col-span-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={closeForm}
                className="rounded-2xl border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-stone-600 transition hover:bg-stone-50">
                Cancel
              </button>
              <button type="submit" disabled={saving}
                className="rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-sky-500/30 transition hover:bg-sky-600 hover:scale-105 disabled:opacity-50">
                {saving ? 'Saving…' : editingId ? '💾 Update User' : '✨ Create User'}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Error banner */}
      {error && !showForm && (
        <div className="rounded-3xl border border-rose-100 bg-rose-50 p-4 text-sm text-rose-600 animate-fade-in">
          ⚠️ {error}
        </div>
      )}

      {/* Table */}
      <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-100 px-6 py-4">
          <h2 className="font-display font-bold text-stone-800">All Users</h2>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-500">
            {users.length} record{users.length !== 1 ? 's' : ''}
          </span>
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
                <th className="px-5 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center text-stone-400">
                    <span className="animate-spin inline-block text-2xl">⏳</span>
                    <span className="ml-2">Loading…</span>
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center text-stone-400">
                    No users yet. Click <strong>Add User</strong> to get started!
                  </td>
                </tr>
              ) : (
                users.map((u, i) => (
                  <tr
                    key={u.id}
                    className="animate-slide-in group transition hover:bg-amber-50/40"
                    style={{ animationDelay: `${i * 0.04}s` }}
                  >
                    <td className="px-5 py-4 font-mono text-xs text-stone-400">#{u.id}</td>
                    <td className="px-5 py-4 font-semibold text-stone-800">{u.fullname || '—'}</td>
                    <td className="px-5 py-4 text-stone-600">{u.email || '—'}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${ROLE_COLORS[(u.user_type||'').toLowerCase()] || 'bg-stone-100 text-stone-500'}`}>
                        {u.user_type || 'unknown'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-stone-400">{u.created_at ? new Date(u.created_at).toLocaleDateString() : '—'}</td>
                    <td className="px-5 py-4 text-stone-400">{u.updated_at ? new Date(u.updated_at).toLocaleDateString() : '—'}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleEdit(u)}
                          className="rounded-xl bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-600 transition hover:bg-amber-100 hover:text-amber-700">
                          ✏️ Edit
                        </button>
                        <button onClick={() => handleDelete(u.id)}
                          className="rounded-xl bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-600 transition hover:bg-rose-100 hover:text-rose-600">
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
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
