// Festival laurel çelengi: iki dal ve ortada yazı. Logo kullanmaz, sade beyaz çizim.
type Props = { label: string; name: string; year?: string; size?: "lg" | "sm" };

function Branch({ flip }: { flip?: boolean }) {
  const leaves = [];
  const cx = 100, cy = 92, r = 74;
  for (let i = 0; i < 9; i++) {
    const a = ((118 + i * 16) * Math.PI) / 180; // sol yay
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a) * -1;
    const rot = (-(118 + i * 16) + 90) % 360;
    leaves.push(
      <ellipse key={`o${i}`} cx={x - 7} cy={y} rx="9" ry="3.6" transform={`rotate(${rot - 35} ${x - 7} ${y})`} />,
      <ellipse key={`i${i}`} cx={x + 6} cy={y + 2} rx="8" ry="3.2" transform={`rotate(${rot + 40} ${x + 6} ${y + 2})`} />
    );
  }
  return (
    <g transform={flip ? "translate(200 0) scale(-1 1)" : undefined} fill="currentColor">
      <path d={`M ${cx + r * Math.cos((118 * Math.PI) / 180)} ${cy - r * Math.sin((118 * Math.PI) / 180)} A ${r} ${r} 0 0 0 ${cx + r * Math.cos((246 * Math.PI) / 180) + 4} ${cy - r * Math.sin((246 * Math.PI) / 180)}`} fill="none" stroke="currentColor" strokeWidth="1.4" />
      {leaves}
    </g>
  );
}

export default function Laurel({ label, name, year, size = "sm" }: Props) {
  const lg = size === "lg";
  return (
    <div className={`relative flex items-center justify-center text-text-primary/85 ${lg ? "h-44 w-52" : "h-36 w-44"}`}>
      <svg viewBox="0 0 200 180" className="absolute inset-0 h-full w-full" aria-hidden>
        <Branch />
        <Branch flip />
      </svg>
      <div className={`relative flex flex-col items-center text-center ${lg ? "w-[6.6rem]" : "w-[5.6rem]"}`}>
        <span className={`uppercase leading-tight tracking-[0.18em] text-muted ${lg ? "text-[9px]" : "text-[8px]"}`}>{label}</span>
        <span className={`mt-1 font-display italic leading-[1.05] ${lg ? "text-[17px]" : "text-[13px]"}`}>{name}</span>
        {year && <span className={`mt-1 tabular-nums text-muted ${lg ? "text-[11px]" : "text-[10px]"}`}>{year}</span>}
      </div>
    </div>
  );
}
