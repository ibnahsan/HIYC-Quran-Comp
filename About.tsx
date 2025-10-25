import FeatureCard from "./FeatureCard";

export default function About() {
  return (
    <section id="about" className="bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-screen-xl items-center gap-12 px-4 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            About HIYC
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            The HIYC Annual Quran Competition is a celebration of unity,
            faith and excellence. Our goal is to cultivate love for the
            Quran across all ages and backgrounds while spotlighting
            outstanding reciters from around the country.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            The event brings families, students, teachers, community
            leaders, and businesses together for a full-day experience
            of recitation, inspiration, marketplace stalls, and awards.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <FeatureCard
              title="All Ages"
              desc="Categories for kids, teens & adults"
            />
            <FeatureCard
              title="Qualified Judges"
              desc="Panel of respected teachers & huffaz"
            />
            <FeatureCard
              title="Major Prizes"
              desc="Awards, gifts & recognition on stage"
            />
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-200 shadow-lg ring-1 ring-slate-900/10">
            <img
              src="/about-photo.jpg"
              alt="Young participant reciting Quran on stage"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 w-40 rounded-xl bg-white p-4 text-xs shadow-lg ring-1 ring-slate-900/10">
            <div className="font-semibold text-slate-800">500+ attendees</div>
            <div className="text-slate-500">expected in 2025</div>
          </div>
        </div>
      </div>
    </section>
  );
}
