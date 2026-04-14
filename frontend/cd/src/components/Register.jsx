import { useState } from 'react'
import { createUser } from '../api.js'
import { Link } from 'react-router-dom'

const EMPTY = { fullname: '', email: '', password: '', user_type: 'user' }

export default function Register() {
  const [form, setForm]         = useState(EMPTY)
  const [message, setMessage]   = useState('')
  const [isError, setIsError]   = useState(false)
  const [loading, setLoading]   = useState(false)
  const [success, setSuccess]   = useState(false)

  const handleChange = ({ target: { name, value } }) =>
    setForm(p => ({ ...p, [name]: value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setMessage(''); setIsError(false)
    try {
      const res = await createUser(form)
      setMessage(res.data?.message || 'User registered successfully! 🎉')
      setSuccess(true)
      setForm(EMPTY)
    } catch (err) {
      setIsError(true)
      setMessage(err.response?.data?.error || err.message || 'Registration failed.')
    } finally { setLoading(false) }
  }

  if (success) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center animate-fade-up">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 text-5xl">
            🎉
          </div>
          <h2 className="font-display mt-6 text-2xl font-bold text-stone-900">Account Created!</h2>
          <p className="mt-2 text-stone-500">{message}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setSuccess(false)}
              className="rounded-2xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/30 hover:bg-emerald-600 transition"
            >
              ＋ Register Another
            </button>
            <Link
              to="/admin"
              className="rounded-2xl border border-stone-200 bg-white px-5 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50 transition"
            >
              View in Admin →
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-up">
      <div className="mx-auto max-w-lg">
        {/* Header */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
            ✨ Register
          </span>
          <h1 className="font-display mt-3 text-3xl font-bold text-stone-900">Create Account</h1>
          <p className="mt-1 text-stone-500">Fill in the details below to add a new user to the system.</p>
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          {message && (
            <div className={`mb-6 flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm animate-fade-in
              ${isError ? 'border-rose-100 bg-rose-50 text-rose-600' : 'border-emerald-100 bg-emerald-50 text-emerald-700'}`}>
              <span>{isError ? '⚠️' : '✅'}</span>
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">Full Name <span className="text-rose-400">*</span></span>
              <input
                type="text" name="fullname" value={form.fullname} onChange={handleChange}
                placeholder="e.g. Jane Doe" required
                className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-3 focus:ring-emerald-400/20 placeholder:text-stone-300"
              />
            </label>

            {/* Email */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">Email <span className="text-rose-400">*</span></span>
              <input
                type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="jane@example.com" required
                className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-3 focus:ring-emerald-400/20 placeholder:text-stone-300"
              />
            </label>

            {/* Password */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">Password <span className="text-rose-400">*</span></span>
              <input
                type="password" name="password" value={form.password} onChange={handleChange}
                placeholder="Choose a strong password" required
                className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-3 focus:ring-emerald-400/20 placeholder:text-stone-300"
              />
            </label>

            {/* Role */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">Role</span>
              <select
                name="user_type" value={form.user_type} onChange={handleChange}
                className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-3 focus:ring-emerald-400/20"
              >
                <option value="user">🙂 User</option>
                <option value="admin">🛡️ Admin</option>
                <option value="moderator">⚡ Moderator</option>
              </select>
            </label>

            {/* Submit */}
            <button
              type="submit" disabled={loading}
              className="mt-2 w-full rounded-2xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/30 transition hover:bg-emerald-600 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? '⏳ Registering…' : '✨ Create Account'}
            </button>
          </form>
        </div>

        {/* Footer note */}
        <p className="mt-5 text-center text-xs text-stone-400">
          Want to manage existing users?{' '}
          <Link to="/admin" className="font-semibold text-amber-600 hover:underline">Go to Admin →</Link>
        </p>
      </div>
    </div>
  )
}
