export default function TicketCard({
  name,
  price,
  blurb,
  highlight,
}: {
  name: string;
  price: string;
  blurb: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={
        "rounded-2xl p-6 text-left shadow-lg ring-1 " +
        (highlight
          ? "bg-white/20 ring-white/70"
          : "bg-white/10 ring-white/20")
      }
    >
      <div className="flex items-baseline justify-between">
        <div>
          <div className="text-sm font-semibold text-white">{name}</div>
          <div className="text-xs text-white/70">Per person / entry</div>
        </div>
        <div className="text-xl font-bold text-white">{price}</div>
      </div>
      <div className="mt-4 text-xs leading-relaxed text-white/80">{blurb}</div>
    </div>
  );
}
