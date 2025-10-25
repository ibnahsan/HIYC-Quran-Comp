import SpeakerCard from "./SpeakerCard";

export default function Speakers() {
  return (
    <section
      id="speakers"
      className="border-t border-slate-200 bg-slate-50 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-screen-xl px-4">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Speakers & Judges
            </h2>
            <p className="mt-3 max-w-xl text-base text-slate-600">
              Our panel includes qualified Qur'an teachers, experienced
              reciters, and respected community figures.
            </p>
          </div>
          <a
            href="#full-speakers"
            className="inline-block text-sm font-semibold text-indigo-700 hover:text-indigo-800"
          >
            View all profiles →
          </a>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <SpeakerCard
            name="Shaykh Ahmed Example"
            role="Head Judge"
            img="/speaker1.jpg"
          />
          <SpeakerCard
            name="Ustadh Fatimah Example"
            role="Recitation Coach"
            img="/speaker2.jpg"
          />
          <SpeakerCard
            name="Dr. Muhammad Example"
            role="Guest Speaker"
            img="/speaker3.jpg"
          />
          <SpeakerCard
            name="Hafidh Aisha Example"
            role="Youth Category Judge"
            img="/speaker4.jpg"
          />
        </div>
      </div>
    </section>
  );
}
