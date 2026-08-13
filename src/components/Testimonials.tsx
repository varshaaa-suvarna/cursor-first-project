const testimonials = [
  {
    quote:
      "Nexus Dev transformed our outdated website into a modern, fast platform. Our lead generation increased by 140% within three months of launch.",
    author: "Sarah Chen",
    role: "CEO, FinFlow",
    initials: "SC",
  },
  {
    quote:
      "The team was responsive, professional, and genuinely invested in our success. They delivered ahead of schedule and under budget.",
    author: "Marcus Williams",
    role: "Founder, Artisan Market",
    initials: "MW",
  },
  {
    quote:
      "From design to deployment, every step was smooth. Our patients love the new portal, and our staff finds it incredibly easy to manage.",
    author: "Dr. Emily Rodriguez",
    role: "Director, HealthBridge Clinic",
    initials: "ER",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by businesses like yours
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote
              key={item.author}
              className="glass flex flex-col rounded-2xl p-8"
            >
              <div className="mb-4 flex gap-1 text-brand-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className="h-4 w-4 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="flex-1 text-sm leading-relaxed text-slate-300">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-3 border-t border-white/10 pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-300">
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {item.author}
                  </p>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
