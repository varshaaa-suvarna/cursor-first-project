const projects = [
  {
    title: "FinFlow Dashboard",
    category: "SaaS Platform",
    description: "A real-time financial analytics dashboard for a fintech startup.",
    gradient: "from-emerald-500/20 to-teal-600/20",
    accent: "text-emerald-400",
  },
  {
    title: "Artisan Market",
    category: "E-Commerce",
    description: "Custom online marketplace connecting local artisans with buyers worldwide.",
    gradient: "from-orange-500/20 to-amber-600/20",
    accent: "text-orange-400",
  },
  {
    title: "HealthBridge",
    category: "Healthcare App",
    description: "Patient portal and telehealth platform for a regional clinic network.",
    gradient: "from-blue-500/20 to-indigo-600/20",
    accent: "text-blue-400",
  },
];

export default function Work() {
  return (
    <section id="work" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
              Portfolio
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Projects we&apos;re proud of
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              A selection of recent work across industries — each tailored to
              our client&apos;s unique goals.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 text-sm font-medium text-brand-400 transition-colors hover:text-brand-300"
          >
            Start your project →
          </a>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all hover:border-white/20"
            >
              <div
                className={`relative flex h-52 items-center justify-center bg-gradient-to-br ${project.gradient}`}
              >
                <div className="absolute inset-0 grid-bg opacity-50" />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
                  <svg
                    className={`h-8 w-8 ${project.accent}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                    />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <p className={`text-xs font-semibold uppercase tracking-wider ${project.accent}`}>
                  {project.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
