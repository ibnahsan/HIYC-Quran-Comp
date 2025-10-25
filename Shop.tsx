export default function Shop() {
  return (
    <section id="shop" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-screen-md px-4 text-center">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Shop (Coming Soon)
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-700">
          Something big is brewing. Our store is in the works and will be
          launching soon.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Sign up below and be first to know.
        </p>

        <form className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Email address"
            className="w-full flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm placeholder-slate-400 sm:w-auto"
            required
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-800"
          >
            Notify Me
          </button>
        </form>
      </div>
    </section>
  );
}
