import { plans, type PlanCell } from "@/app/content";

// Plans and pricing table (Ray, 2026-12-19). All wording and every price live in content.ts (`plans`).
// Directive Pro is the highlighted column, as in the app's purchase screen. Gold is #C5A059 only (tailwind `gold`).
// On a phone the same rows stack: the feature name on its own line, the three plans side by side under it.

function Cell({ value, featured }: { value: PlanCell; featured: boolean }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center">
        <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" className={featured ? "text-gold" : "text-gold/80"}>
          <path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center">
        <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span className={`text-[13px] leading-snug ${featured ? "text-white" : "text-white/75"}`}>{value}</span>;
}

export default function Plans() {
  const cols = plans.columns;
  const featuredCol = "bg-gold/[0.06]";

  return (
    <section id="plans" className="relative scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="font-mono text-[11px] tracking-[0.18em] text-gold/80">{plans.eyebrow}</div>
        <h2 className="mt-3 font-display text-[34px] leading-[1.05] text-white sm:text-[44px]">{plans.heading}</h2>
        <p className="mt-4 max-w-[56ch] text-[15.5px] leading-relaxed text-white/60">{plans.intro}</p>

        <div className="mt-10 hidden overflow-x-auto rounded-2xl border hairline bg-white/[0.02] md:block">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <caption className="sr-only">Directive plans compared: Free, Cruise and Pro</caption>
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 w-[34%] bg-[#060B1A] px-4 py-5 align-bottom sm:px-6">
                  <span className="font-mono text-[10.5px] tracking-[0.16em] text-white/45">FEATURE</span>
                </th>
                {cols.map((c) => (
                  <th
                    key={c.id}
                    scope="col"
                    className={`px-4 py-5 text-center align-bottom sm:px-5 ${c.featured ? `${featuredCol} border-x border-t border-gold/40` : ""}`}
                  >
                    {c.featured && "badge" in c && c.badge ? (
                      <div className="mx-auto mb-2 w-fit rounded-full bg-gold px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.12em] text-obsidian">
                        {c.badge}
                      </div>
                    ) : null}
                    <div className={`text-[13px] font-semibold tracking-[0.04em] ${c.featured ? "text-gold" : "text-white"}`}>{c.name}</div>
                    <div className="mt-2 flex items-baseline justify-center gap-1">
                      <span className="font-display text-[34px] leading-none text-white">{c.price}</span>
                      {c.period ? <span className="text-[12.5px] text-white/55">{c.period}</span> : null}
                    </div>
                    <div className="mt-1.5 text-[11.5px] leading-snug text-white/50">{c.sub}</div>
                  </th>
                ))}
              </tr>
            </thead>
            {plans.groups.map((g) => (
              <tbody key={g.name}>
                <tr>
                  <th
                    scope="colgroup"
                    colSpan={1}
                    className="sticky left-0 z-10 border-t hairline bg-[#060B1A] px-4 pb-2 pt-6 sm:px-6"
                  >
                    <span className="font-mono text-[10.5px] tracking-[0.16em] text-gold/80">{g.name.toUpperCase()}</span>
                  </th>
                  {cols.map((c) => (
                    <td key={c.id} className={`border-t hairline ${c.featured ? `${featuredCol} border-x border-x-gold/40` : ""}`} />
                  ))}
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.label} className="group">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 border-t border-white/[0.05] bg-[#060B1A] px-4 py-3.5 text-[14px] font-normal leading-snug text-white/80 sm:px-6"
                    >
                      {r.label}
                    </th>
                    {r.cells.map((v, i) => {
                      const featured = cols[i].featured;
                      return (
                        <td
                          key={cols[i].id}
                          className={`border-t border-white/[0.05] px-4 py-3.5 text-center align-middle sm:px-5 ${featured ? `${featuredCol} border-x border-x-gold/40` : ""}`}
                        >
                          <Cell value={v} featured={featured} />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            ))}
            <tfoot>
              <tr>
                <td className="sticky left-0 z-10 bg-[#060B1A]" />
                {cols.map((c) => (
                  <td key={c.id} className={c.featured ? `${featuredCol} h-3 border-x border-b border-gold/40` : "h-3"} />
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
        <MobilePlans />

        <ul className="mt-6 space-y-1.5 text-[12.5px] leading-relaxed text-white/50">
          {plans.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Phones: the plan prices across the top, then each feature with its three values under it, Pro highlighted. */
function MobilePlans() {
  const cols = plans.columns;
  return (
    <div className="mt-10 overflow-hidden rounded-2xl border hairline bg-white/[0.02] md:hidden">
      <div className="grid grid-cols-3 border-b hairline">
        {cols.map((c) => (
          <div key={c.id} className={`px-2 py-4 text-center ${c.featured ? "bg-gold/[0.08]" : ""}`}>
            {c.featured && "badge" in c && c.badge ? (
              <div className="mx-auto mb-1.5 w-fit rounded-full bg-gold px-2 py-0.5 font-mono text-[8.5px] font-semibold tracking-[0.1em] text-obsidian">
                {c.badge}
              </div>
            ) : null}
            <div className={`text-[11.5px] font-semibold leading-tight ${c.featured ? "text-gold" : "text-white"}`}>{c.name}</div>
            <div className="mt-1.5 font-display text-[26px] leading-none text-white">{c.price}</div>
            <div className="mt-1 text-[10.5px] leading-snug text-white/55">{c.period || c.sub}</div>
            {"phoneSub" in c && c.phoneSub ? <div className="mt-1 text-[10.5px] leading-snug text-white/55">{c.phoneSub}</div> : null}
          </div>
        ))}
      </div>
      {plans.groups.map((g) => (
        <div key={g.name}>
          <div className="px-4 pb-1 pt-5 font-mono text-[10px] tracking-[0.16em] text-gold/80">{g.name.toUpperCase()}</div>
          {g.rows.map((r) => (
            <div key={r.label} className="border-t border-white/[0.05] px-0 pt-3">
              <div className="px-4 text-[13.5px] leading-snug text-white/85">{r.label}</div>
              <dl className="mt-2 grid grid-cols-3">
                {r.cells.map((v, i) => (
                  <div key={cols[i].id} className={`px-2 pb-3 pt-1 text-center ${cols[i].featured ? "bg-gold/[0.08]" : ""}`}>
                    <dt className="sr-only">{cols[i].name}</dt>
                    <dd className="text-[12px] leading-snug">
                      <Cell value={v} featured={cols[i].featured} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
