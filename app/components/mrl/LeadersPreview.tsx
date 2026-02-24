import { LEADERS_SAMPLE } from "@/lib/mrlData";
import { MRL_LINKS } from "@/lib/mrlLinks";

export default function LeadersPreview() {
  return (
    <section className="rounded-2xl border border-[color:var(--mrl-border)] bg-[color:var(--mrl-panel)] p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Leaders</h3>
        <a href={MRL_LINKS.leaders} target="_blank" rel="noreferrer" className="text-xs text-[color:var(--mrl-goldSoft)]">
          All leaders →
        </a>
      </div>

      <div className="mt-4 grid gap-4">
        {LEADERS_SAMPLE.map((l) => (
          <div key={l.label} className="rounded-xl border border-[color:var(--mrl-border)] bg-black/25 p-4">
            <div className="text-[11px] tracking-[0.18em] text-white/55">{l.label}</div>
            <div className="mt-2 flex items-end justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">{l.name}</div>
                <div className="text-xs text-white/60">{l.team}</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-semibold text-[color:var(--mrl-goldSoft)]">{l.value}</div>
                <div className="text-[11px] text-white/55">{l.sub}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}