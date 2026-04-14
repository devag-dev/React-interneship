import { Link } from 'react-router-dom'

const cards = [
  {
    to: '/report',
    emoji: '📊',
    color: 'bg-amber-50 border-amber-200',
    accent: 'text-amber-600',
    btn: 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/30',
    title: 'View Report',
    desc: 'See all users fetched live from your MySQL backend in a clean overview table.',
  },
  {
    to: '/admin',
    emoji: '⚙️',
    color: 'bg-sky-50 border-sky-200',
    accent: 'text-sky-600',
    btn: 'bg-sky-500 hover:bg-sky-600 shadow-sky-500/30',
    title: 'Admin Panel',
    desc: 'Create, edit and delete user records. Full CRUD wired to your Express API.',
  },
  {
    to: '/register',
    emoji: '✨',
    color: 'bg-emerald-50 border-emerald-200',
    accent: 'text-emerald-600',
    btn: 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/30',
    title: 'Register User',
    desc: 'Add a new user directly from this friendly form — data goes straight to the DB.',
  },
]

export default function Home() {
  return (
    <div className="space-y-10 animate-fade-up">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 to-orange-500 px-8 py-14 text-white shadow-2xl shadow-amber-500/20">
        {/* decorative blobs */}
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-8 left-1/3 h-32 w-32 rounded-full bg-white/10 blur-2xl" />

        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest">
            🎓 Internship Project
          </span>
          <h1 className="font-display mt-4 text-4xl font-bold leading-tight sm:text-5xl">
            Welcome back!<br />
            <span className="text-amber-100">Your dashboard is ready.</span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-orange-100">
            Manage users, view live backend data, and register new accounts — all in one beautiful place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/report"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-2.5 text-sm font-semibold text-amber-600 shadow-lg transition hover:scale-105 hover:shadow-xl"
            >
              📊 See Report
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 rounded-2xl bg-white/20 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/30"
            >
              ⚙️ Admin Panel
            </Link>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section>
        <h2 className="font-display text-xl font-bold text-stone-800">Quick Actions</h2>
        <p className="mt-1 text-sm text-stone-500">Jump right into what you need</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {cards.map((c, i) => (
            <div
              key={c.to}
              className={`rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${c.color} animate-fade-up`}
              style={{ animationDelay: `${i * 0.1 + 0.1}s` }}
            >
              <div className="text-3xl">{c.emoji}</div>
              <h3 className={`font-display mt-4 text-lg font-bold ${c.accent}`}>{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{c.desc}</p>
              <Link
                to={c.to}
                className={`mt-5 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-105 ${c.btn}`}
              >
                Open →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Stack info */}
      <section className="rounded-3xl border border-stone-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-stone-800">Tech Stack</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {['React 19','React Router','Tailwind CSS','Axios','Node.js','Express','MySQL2'].map(t => (
            <span key={t} className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">{t}</span>
          ))}
        </div>
      </section>
    </div>
  )
}
