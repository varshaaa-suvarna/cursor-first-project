export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute top-20 right-0 h-[400px] w-[400px] rounded-full bg-violet-600/15 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-300 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            Accepting new projects for Q3 2026
          </div>

          <h1
            className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl animate-slide-up"
            style={{ animationDelay: "0.1s" }}
          >
            We build websites that{" "}
            <span className="text-gradient">drive real growth</span>
          </h1>

          <p
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            Nexus Dev Studio is a web development agency specializing in
            high-performance sites, custom web apps, and digital experiences
            that convert visitors into customers.
          </p>

          <div
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-slide-up"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              href="#contact"
              className="group flex items-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-brand-500 hover:shadow-xl hover:shadow-brand-500/30"
            >
              Get a Free Quote
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#work"
              className="rounded-full border border-white/15 px-8 py-3.5 text-base font-semibold text-slate-300 transition-all hover:border-white/30 hover:bg-white/5 hover:text-white"
            >
              View Our Work
            </a>
          </div>

          <div
            className="mt-16 grid grid-cols-2 gap-8 border-t border-white/10 pt-10 sm:grid-cols-4 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            {[
              { value: "120+", label: "Projects Delivered" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "5yr", label: "Average Partnership" },
              { value: "24/7", label: "Support Available" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
