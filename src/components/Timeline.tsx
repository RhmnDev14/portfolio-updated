import Image from "next/image";

export type TimelineItem = {
  key: string;
  period: string;
  current?: boolean;
  title: string;
  org: string;
  logoUrl?: string;
  description?: string;
};

// Fallback mark when there's no logo: "PT Bank Rakyat Indonesia (Persero) Tbk" -> "BRI".
// Single pass without regex, so the cost stays linear in the length of the name.
const initials = (org: string) => {
  let depth = 0;
  let outside = "";
  for (const ch of org) {
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    else if (depth === 0) outside += ch;
  }
  return outside
    .split(" ")
    .filter((w) => w && !["PT", "Tbk", "CV"].includes(w))
    .slice(0, 3)
    .map((w) => w[0].toUpperCase())
    .join("");
};

// Vertical timeline: dates in the left rail, a line joining each entry.
export default function Timeline({ items }: Readonly<{ items: TimelineItem[] }>) {
  return (
    <ol className="relative">
      {items.map((it) => (
        <li key={it.key} className="relative grid gap-2 pb-10 pl-8 lg:grid-cols-[12rem_1fr] lg:gap-10 lg:pl-0">
          <p className="text-sm font-medium text-slate lg:pt-1.5 lg:text-right">
            {it.period}
            {it.current && (
              <span className="ml-2 rounded-full bg-signal px-2 py-0.5 text-xs font-semibold text-ink">Current</span>
            )}
          </p>
          <span aria-hidden className="absolute left-[5px] top-1.5 bottom-0 w-px bg-rule lg:left-[calc(12rem+1.25rem)]" />
          <span
            aria-hidden
            className={`absolute left-0 top-1.5 size-[11px] rounded-full ring-4 ring-paper lg:left-[calc(12rem+1.25rem-5px)] ${it.current ? "bg-gopher" : "bg-ink"}`}
          />
          <div className="flex gap-4 lg:pl-6">
            {it.logoUrl ? (
              <Image src={it.logoUrl} alt="" width={48} height={48} className="size-12 shrink-0 rounded-xl bg-white object-contain p-1.5 ring-1 ring-rule" />
            ) : (
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-xl bg-white font-display text-sm font-extrabold text-ink ring-1 ring-rule">
                {initials(it.org)}
              </span>
            )}
            <div>
              <h3 className="font-display text-[clamp(1.25rem,2.4vw,1.5rem)] font-bold leading-tight">{it.title}</h3>
              <p className="font-medium text-ink/75">{it.org}</p>
              {it.description && <p className="mt-2 max-w-[60ch] text-ink/75 leading-relaxed">{it.description}</p>}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
