import { MRL_LINKS } from "@/lib/mrlLinks";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden min-h-[100svh] md:min-h-0">
      {/* MOBILE: video background */}
      <div className="absolute inset-0 md:hidden">
        <video autoPlay loop muted playsInline className="h-full w-full object-cover">
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        {/* overlays for readability (LESS DARK now) */}
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />
      </div>

      {/* DESKTOP: image background */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
        <img src="/hero-bg.jpg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-10 md:py-20">
        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* LEFT */}
          <div className="min-w-0 md:pt-0">
            {/* Mobile center push */}
            <div className="md:block flex min-h-[100svh] flex-col justify-center md:min-h-0">
              <div className="text-xs tracking-[0.35em] text-white/70">OFFICIAL SITE</div>

              <h1 className="font-[var(--font-heading)] font-extrabold -skew-x-6 text-[clamp(3.2rem,10vw,8rem)] leading-[0.85] uppercase tracking-[0.03em]">
                <span className="text-[color:var(--mrl-gold)]">MAMBA</span>
                <br />
                REC LEAGUE
              </h1>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={MRL_LINKS.register}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-[color:var(--mrl-gold)] px-5 py-3 text-sm font-extrabold text-black hover:opacity-90 transition"
                >
                  REGISTER NOW
                </a>
                <a
                  href={MRL_LINKS.standings}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-[color:var(--mrl-border)] bg-black/35 px-5 py-3 text-sm font-extrabold text-white hover:border-[color:var(--mrl-gold)]/60 transition"
                >
                  VIEW STANDINGS
                </a>
              </div>
            </div>
          </div>

          {/* DESKTOP ONLY: reels card */}
          <div className="hidden md:block">
            <div className="flex justify-center">
              <div className="relative w-full max-w-[360px] aspect-[9/16] overflow-hidden rounded-xl">
                <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover">
                  <source src="/hero.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/15" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE ONLY: Scroll hint */}
      <div className="pointer-events-none absolute bottom-6 left-0 right-0 flex justify-center md:hidden">
        <div className="flex flex-col items-center gap-2 text-white/75">
          <div className="text-[10px] font-black tracking-[0.28em]">SCROLL</div>
          <div className="h-8 w-[2px] overflow-hidden rounded-full bg-white/20">
            <div className="h-3 w-full animate-[mrlScroll_1.2s_ease-in-out_infinite] bg-[color:var(--mrl-goldSoft)]" />
          </div>
        </div>
      </div>
    </section>
  );
}