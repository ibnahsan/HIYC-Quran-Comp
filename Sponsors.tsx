export default function Sponsors() {
  return (
    <section
      id="sponsors"
      className="border-t border-slate-200 bg-slate-50 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-screen-xl px-4 text-center">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Sponsors & Partners
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          We are proud to be supported by organisations that believe in Qur'an
          education, community well-being and youth development.
        </p>

        <div className="mx-auto mt-10 grid h-full max-w-4xl grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="flex h-24 items-center justify-center rounded-xl bg-white p-4 shadow ring-1 ring-slate-900/10"
            >
              <img
                src={`/sponsor${i}.png`}
                alt={`Sponsor ${i}`}
                className="max-h-12 w-auto object-contain"
              />
            </div>
          ))}
        </div>

        <a
          href="#contact"
          className="mt-10 inline-block rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow hover:bg-slate-50"
        >
          Become a Sponsor
        </a>
      </div>
    </section>
  );
}
