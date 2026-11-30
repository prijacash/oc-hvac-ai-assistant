const links = [
  { href: "#problem", label: "The problem" },
  { href: "#demo", label: "Live demo" },
  { href: "#how", label: "How it works" },
  { href: "#impact", label: "Impact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07080d]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <a href="#top" className="shrink-0 text-sm font-extrabold tracking-tight text-ink">
          OC HVAC Assistant
        </a>
        <nav aria-label="Page" className="hidden min-w-0 flex-1 md:block">
          <ul className="flex justify-center gap-5">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#demo" className="btn-accent ml-auto shrink-0 px-4 text-sm">
          Try the demo
        </a>
      </div>
      <nav aria-label="Page" className="border-t border-white/10 md:hidden">
        <ul className="flex gap-4 overflow-x-auto px-4">
          {links.map((link) => (
            <li key={link.href} className="shrink-0">
              <a href={link.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
