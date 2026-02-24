"use client";

import Image from "next/image";
import { SCHEDULE } from "@/data/mrlSchedule";
import { logoFor } from "@/data/teamLogos";

function GamePill({
  away,
  home,
  timeLabel,
  division,
}: {
  away: string;
  home: string;
  timeLabel: string;
  division: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-full border border-[color:var(--mrl-border)] bg-black/40 px-4 py-2">
      <div className="flex items-center gap-2">
        <Image
          src={logoFor(away)}
          alt=""
          width={18}
          height={18}
          className="h-[18px] w-[18px] rounded-full"
        />
        <span className="text-[11px] font-black tracking-normal text-white/90 whitespace-nowrap">
          {away}
        </span>
      </div>

      <span className="mx-2 flex-shrink-0 text-[10px] font-black text-[color:var(--mrl-goldSoft)]">
        VS
      </span>

      <div className="flex items-center gap-2">
        <Image
          src={logoFor(home)}
          alt=""
          width={18}
          height={18}
          className="h-[18px] w-[18px] rounded-full"
        />
        <span className="text-[11px] font-black tracking-normal text-white/90 whitespace-nowrap">
          {home}
        </span>
      </div>

      <span className="ml-2 text-[10px] font-extrabold text-white/70 whitespace-nowrap">
        {timeLabel}
      </span>

      <span className="ml-2 rounded-full border border-[color:var(--mrl-border)] bg-black/30 px-2 py-1 text-[9px] font-black text-white/70 whitespace-nowrap">
        {division}
      </span>
    </div>
  );
}

export default function NextGamesStrip() {
  const games = SCHEDULE;

  return (
    <section className="border-b border-[color:var(--mrl-border)] bg-black/60">
      <div className="w-full px-4 py-3">
        {/* MOBILE */}
        <div className="md:hidden">
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-black tracking-[0.28em] text-white/60">
              NEXT GAMES
            </div>
            <a
              href="/schedule"
              className="text-[11px] font-black text-[color:var(--mrl-goldSoft)]"
            >
              FULL →
            </a>
          </div>

          {/* swipe row only */}
          <div className="mt-2 overflow-x-auto overscroll-x-contain whitespace-nowrap [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="inline-flex gap-3 pr-4">
              {games.map((g) => (
                <GamePill
                  key={g.id}
                  away={g.away}
                  home={g.home}
                  timeLabel={g.timeLabel}
                  division={g.division}
                />
              ))}
            </div>
          </div>
        </div>

        {/* DESKTOP */}
        <div className="hidden md:flex items-center gap-4">
          <div className="shrink-0 text-[11px] font-black tracking-[0.28em] text-white/60">
            NEXT GAMES
          </div>

          <div className="relative flex-1 overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black to-transparent z-10" />

            <div className="mrl-marquee inline-flex items-center gap-6 whitespace-nowrap">
              {[...games, ...games].map((g, i) => (
                <GamePill
                  key={i}
                  away={g.away}
                  home={g.home}
                  timeLabel={g.timeLabel}
                  division={g.division}
                />
              ))}
            </div>
          </div>

          <a
            href="/schedule"
            className="shrink-0 text-xs font-black text-[color:var(--mrl-goldSoft)] hover:text-[color:var(--mrl-gold)] transition"
          >
            FULL SCHEDULE →
          </a>
        </div>
      </div>
    </section>
  );
}