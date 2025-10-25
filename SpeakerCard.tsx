export default function SpeakerCard({
  name,
  role,
  img,
}: {
  name: string;
  role: string;
  img: string;
}) {
  return (
    <div className="group rounded-2xl bg-white p-6 text-center shadow ring-1 ring-slate-900/5 transition hover:shadow-lg hover:ring-slate-900/10">
      <div className="mx-auto h-24 w-24 overflow-hidden rounded-full ring-2 ring-indigo-600 ring-offset-2 ring-offset-white">
        <img src={img} alt={name} className="h-full w-full object-cover" />
      </div>
      <div className="mt-4 text-sm font-semibold text-slate-900">{name}</div>
      <div className="text-xs text-slate-500">{role}</div>
    </div>
  );
}
