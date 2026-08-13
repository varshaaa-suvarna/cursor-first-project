const footerLinks = {
  Services: ["Web Development", "UI/UX Design", "E-Commerce", "Maintenance"],
  Company: ["About", "Portfolio", "Process", "Contact"],
  Connect: ["Twitter", "LinkedIn", "GitHub", "Dribbble"],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-violet-600 text-sm font-bold text-white">
                N
              </span>
              <span className="text-lg font-semibold tracking-tight">
                Nexus<span className="text-brand-400">Dev</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              A web development agency crafting fast, beautiful, and scalable
              digital experiences for ambitious businesses.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white">{title}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-500 transition-colors hover:text-slate-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-600">
            &copy; {new Date().getFullYear()} Nexus Dev Studio. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-slate-600 transition-colors hover:text-slate-400">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-slate-600 transition-colors hover:text-slate-400">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
