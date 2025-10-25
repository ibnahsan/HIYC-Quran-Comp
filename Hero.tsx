export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-slate-900 text-white"
    >
      <img
        src="/hero-bg.jpg"
        alt="Crowd at Quran competition event"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="relative mx-auto flex max-w-screen-xl flex-col items-start gap-10 px-4 py-20 lg:flex-row lg:items-center lg:py-28">
        <div className="max-w-2xl">
          <p className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-white/90">
            National Event • Family Friendly
          </p>
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            HIYC Annual Quran Competition
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/90 sm:text-lg">
            HIYC Annual Quran Competition is a national event dedicated to nurturing a love
            for the Quran in the hearts of all Australians.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#tickets"
              className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-indigo-700"
            >
              Buy Tickets
            </a>
            <a
              id="apply"
              href="#stall"
              className="rounded-lg border border-white/40 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Apply to Participate
            </a>
          </div>
          <div className="mt-6 text-xs text-white/70">
            <p>Date: 14 December 2025 • Location: Melbourne, Australia</p>
          </div>
        </div>

        <div className="w-full max-w-sm rounded-2xl bg-white/90 p-6 text-slate-900 shadow-xl backdrop-blur">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-indigo-700">
            Highlights
          </div>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600">•</span> Cash prizes & awards
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600">•</span> Qualified judges &
              reciters
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600">•</span> Youth, teen & adult
              categories
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600">•</span> Marketplace & community
              stalls
            </li>
          </ul>
          <a
            href="#stall"
            className="mt-6 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-center text-sm font-semibold text-slate-800 shadow hover:bg-slate-50"
          >
            Book a Stall
          </a>
        </div>
      </div>
    </section>
  );
}
