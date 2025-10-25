export default function Stall() {
  return (
    <section id="stall" className="bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-screen-xl gap-12 px-4 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Book a Stall
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            Whether you're selling products, promoting a service, or representing
            a community organisation, HIYC is a high-foot-traffic,
            family-friendly environment. Stalls are limited — secure your spot.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-slate-700">
            <li className="flex gap-2">
              <span className="text-indigo-600">•</span> Commercial + community
              stalls welcome
            </li>
            <li className="flex gap-2">
              <span className="text-indigo-600">•</span> Power access available
              (limited)
            </li>
            <li className="flex gap-2">
              <span className="text-indigo-600">•</span> Marketing shout-out
              included
            </li>
          </ul>
        </div>

        <form className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm shadow-sm">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col">
              <label className="font-medium text-slate-800">
                Business / Org Name *
              </label>
              <input className="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-2" required />
            </div>

            <div className="flex flex-col">
              <label className="font-medium text-slate-800">
                Contact Name *
              </label>
              <input className="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-2" required />
            </div>

            <div className="flex flex-col">
              <label className="font-medium text-slate-800">
                Email *
              </label>
              <input
                type="email"
                className="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-2"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="font-medium text-slate-800">
                Phone *
              </label>
              <input className="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-2" required />
            </div>

            <div className="flex flex-col sm:col-span-2">
              <label className="font-medium text-slate-800">
                Describe what you'll be selling / promoting *
              </label>
              <textarea
                className="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-2"
                rows={3}
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="font-medium text-slate-800">Stall Size</label>
              <select className="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-2">
                <option>Standard (2m x 2m)</option>
                <option>Large (3m x 3m)</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="font-medium text-slate-800">
                Power Required?
              </label>
              <select className="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-2">
                <option>No</option>
                <option>Yes (extra fee)</option>
              </select>
            </div>

            <div className="sm:col-span-2 flex items-start gap-2 text-[11px] text-slate-600">
              <input type="checkbox" className="mt-1" />
              <span>
                I agree to be contacted regarding payment, setup times and
                compliance requirements.
              </span>
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full rounded-lg bg-indigo-700 px-4 py-3 text-center text-sm font-semibold text-white shadow hover:bg-indigo-800"
              >
                Submit Stall Request
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
