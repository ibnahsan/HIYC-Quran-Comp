import TicketCard from "./TicketCard";

export default function Tickets() {
  return (
    <section id="tickets" className="bg-indigo-700 py-16 text-white lg:py-20">
      <div className="mx-auto max-w-screen-xl px-4 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">Tickets & Entry</h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-white/90">
          Reserve your seat at Australia's premier national Qur'an competition.
          Limited capacity venue — secure your entry early.
        </p>

        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-3">
          <TicketCard
            name="General Admission"
            price="$25"
            blurb="Full-day access to all recitations, talks & awards ceremony"
            highlight
          />
          <TicketCard
            name="Family Pass"
            price="$60"
            blurb="Discounted group entry for up to 4 immediate family members"
          />
          <TicketCard
            name="Under 12"
            price="Free"
            blurb="Must be accompanied by a ticketed adult / guardian"
          />
        </div>

        <a
          href="#checkout"
          className="mt-10 inline-block rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow hover:bg-slate-100"
        >
          Go to Checkout
        </a>
      </div>
    </section>
  );
}
