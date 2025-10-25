export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between px-4 py-4">
        <a href="#home" className="flex items-center gap-2">
          <img
            src="/logo-hiyc.svg"
            alt="HIYC Logo"
            className="h-10 w-auto"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold uppercase tracking-wide text-slate-800">
              HIYC
            </span>
            <span className="text-[10px] text-slate-500">
              Annual Quran Competition
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
          <a href="#about" className="hover:text-slate-900">
            About
          </a>
          <a href="#tickets" className="hover:text-slate-900">
            Book Tickets
          </a>
          <a href="#apply" className="hover:text-slate-900">
            Apply to Participate
          </a>
          <a href="#speakers" className="hover:text-slate-900">
            Speakers
          </a>
          <a href="#sponsors" className="hover:text-slate-900">
            Sponsors
          </a>
          <a href="#stall" className="hover:text-slate-900">
            Book a Stall
          </a>
          <a href="#shop" className="hover:text-slate-900">
            Shop
          </a>
          <a
            href="#tickets"
            className="inline-block rounded-lg bg-indigo-700 px-4 py-2 text-white shadow hover:bg-indigo-800"
          >
            Buy Tickets
          </a>
        </nav>

        <button
          className="inline-flex h-10 w-10 flex-col items-center justify-center rounded-lg border border-slate-300 text-slate-700 md:hidden"
          aria-label="Open menu"
        >
          <span className="mb-1 h-0.5 w-5 bg-slate-700" />
          <span className="mb-1 h-0.5 w-5 bg-slate-700" />
          <span className="h-0.5 w-5 bg-slate-700" />
        </button>
      </div>
    </header>
  );
}
