import { STANDINGS_SAMPLE } from "@/lib/mrlData";
import { MRL_LINKS } from "@/lib/mrlLinks";

export default function StandingsPreview() {
  return (
    <section className="rounded-2xl border border-[color:var(--mrl-border)] bg-[color:var(--mrl-panel)] p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Standings Snapshot</h3>
        <a href={MRL_LINKS.standings} target="_blank" rel="noreferrer" className="text-xs text-[color:var(--mrl-goldSoft)]">
          View all →
        </a>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-[color:var(--mrl-border)]">
        <div className="grid grid-cols-[54px_1fr_44px_44px_64px] gap-2 bg-black/40 px-3 py-2 text-[11px] text-white/55">
          <div>RANK</div><div>TEAM</div><div className="text-right">W</div><div className="text-right">L</div><div className="text-right">PCT</div>
        </div>
        {STANDINGS_SAMPLE.map((r) => (
          <div
            key={r.rank}
            className={`grid grid-cols-[54px_1fr_44px_44px_64px] gap-2 px-3 py-2 text-xs border-t border-[color:var(--mrl-border)] ${
              r.rank === 1 ? "bg-[color:var(--mrl-gold)]/10" : "bg-black/20"
            }`}
          >
            <div className={r.rank === 1 ? "text-[color:var(--mrl-goldSoft)] font-semibold" : "text-white/70"}>#{r.rank}</div>
            <div className="truncate">{r.team}</div>
            <div className="text-right text-white/80">{r.w}</div>
            <div className="text-right text-white/80">{r.l}</div>
            <div className="text-right text-white/60">{r.pct}</div>
          </div>
        ))}
      </div>
    </section>
  );
}