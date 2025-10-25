export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-16 pb-10 text-slate-200">
      <div className="mx-auto grid max-w-screen-xl gap-10 px-4 text-sm md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img
              src="/logo-hiyc.svg"
              alt="HIYC logo"
              className="h-8 w-auto brightness-0 invert"
            />
            <div className="font-semibold leading-tight text-slate-100">
              HIYC
            </div>
          </div>
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-400">
            HIYC Annual Quran Competition is a national event dedicated to
            nurturing a love for the Qur'an in the hearts of all Australians.
          </p>
        </div>

        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-100">
            Quick Links
          </div>
          <ul className="mt-4 space-y-2 text-slate-400">
            <li>
              <a className="hover:text-white" href="#tickets">
                Buy Tickets
              </a>
            </li>
            <li>
              <a className="hover:text-white" href="#apply">
                Apply to Participate
              </a>
            </li>
            <li>
              <a className="hover:text-white" href="#stall">
                Book a Stall
              </a>
            </li>
            <li>
              <a className="hover:text-white" href="#sponsors">
                Sponsors
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-100">
            Contact
          </div>
          <ul className="mt-4 space-y-2 text-slate-400">
            <li>info@hiyc.org.au</li>
            <li>+61 400 000 000</li>
            <li>Melbourne, Australia</li>
          </ul>
        </div>

        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-100">
            Stay Updated
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            Join our mailing list for event updates, finalists, stall
            announcements and more.
          </p>

          <form className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Email address"
              className="w-full flex-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-200 placeholder-slate-500"
              required
            />
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow hover:bg-indigo-700"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-screen-xl border-t border-slate-800 px-4 pt-6 text-center text-[11px] text-slate-600">
        <p>© {new Date().getFullYear()} HIYC. All rights reserved.</p>
      </div>
    </footer>
  );
}
