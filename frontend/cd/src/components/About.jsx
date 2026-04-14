export default function About() {
  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header card */}
      <section className="rounded-3xl bg-gradient-to-br from-violet-500 to-indigo-600 p-8 text-white shadow-xl shadow-violet-500/20">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest">
          💡 About
        </span>
        <h1 className="font-display mt-4 text-4xl font-bold">About This App</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-violet-100">
          A full-stack internship project built with React on the frontend and Node.js + Express + MySQL on the backend.
        </p>
      </section>

      {/* Details */}
      <div className="grid gap-5 sm:grid-cols-2">
        {[
          {
            icon: '🎨',
            title: 'Frontend',
            color: 'border-amber-200 bg-amber-50',
            accent: 'text-amber-700',
            items: ['React 19 with Vite','React Router v7','Tailwind CSS v4','Axios for HTTP','Sora + DM Sans fonts'],
          },
          {
            icon: '🛠️',
            title: 'Backend',
            color: 'border-sky-200 bg-sky-50',
            accent: 'text-sky-700',
            items: ['Node.js + Express 5','MySQL2 database','REST API (GET/POST/PUT/DELETE)','CORS enabled','JSON body parsing'],
          },
        ].map(card => (
          <div key={card.title} className={`rounded-3xl border p-6 ${card.color}`}>
            <div className="text-3xl">{card.icon}</div>
            <h2 className={`font-display mt-3 text-xl font-bold ${card.accent}`}>{card.title}</h2>
            <ul className="mt-4 space-y-2">
              {card.items.map(item => (
                <li key={item} className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-stone-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* API endpoints */}
      <section className="rounded-3xl border border-stone-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-stone-800">API Endpoints</h2>
        <div className="mt-4 space-y-3">
          {[
            { method: 'GET',    path: '/select',      color: 'bg-emerald-100 text-emerald-700', desc: 'Fetch all users' },
            { method: 'POST',   path: '/insert',      color: 'bg-sky-100 text-sky-700',         desc: 'Create new user' },
            { method: 'PUT',    path: '/update/:id',  color: 'bg-amber-100 text-amber-700',     desc: 'Update user by ID' },
            { method: 'DELETE', path: '/delete/:id',  color: 'bg-rose-100 text-rose-700',       desc: 'Delete user by ID' },
          ].map(e => (
            <div key={e.path} className="flex flex-wrap items-center gap-3 rounded-2xl bg-stone-50 px-4 py-3">
              <span className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${e.color}`}>{e.method}</span>
              <code className="font-mono text-sm text-stone-700">{e.path}</code>
              <span className="text-sm text-stone-500">{e.desc}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
