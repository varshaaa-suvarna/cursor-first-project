const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We learn about your business, audience, and goals through a detailed kickoff call and questionnaire.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Wireframes and high-fidelity mockups bring your vision to life before a single line of code is written.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "Our engineers build your site with clean, maintainable code — with regular check-ins along the way.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description:
      "We deploy, test across devices, and provide training plus ongoing maintenance to keep things running smoothly.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            How We Work
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            A proven process, every time
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Transparent communication and structured milestones keep your
            project on track from start to finish.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-brand-500/50 via-brand-500/20 to-transparent lg:left-1/2 lg:block" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative flex flex-col gap-6 lg:flex-row lg:items-center ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                <div className="hidden lg:block lg:w-1/2" />
                <div className="absolute left-8 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-brand-500 bg-slate-950 lg:left-1/2 lg:block" />
                <div
                  className={`lg:w-1/2 ${index % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16"}`}
                >
                  <span className="text-sm font-bold text-brand-400">
                    {step.number}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
