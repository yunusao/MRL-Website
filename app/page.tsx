import Navbar from "@/components/mrl/Navbar";
import Footer from "@/components/mrl/Footer";
import Hero from "@/components/mrl/Hero";
import NextGamesStrip from "@/components/mrl/NextGamesStrip";

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-[color:var(--mrl-bg)] text-[color:var(--mrl-text)]">
      <Navbar />
      <main>
        <Hero />
        <NextGamesStrip />

        {/* PROMO STRIPS */}
        <div className="mx-auto w-full max-w-6xl px-5 pb-12">
          <section className="mt-10 space-y-6">
            {[
              {
                kicker: "SIGN UP NOW",
                title: "LIMITED SPOTS AVAILABLE",
                body: "Lock in your spot for the season. Weekly games, standings, and playoffs.",
                cta: "REGISTER",
                href: "/register",
                img: "/promostrip1.jpg",
                // lift player up (try 35% / 25% / 20% depending on the photo)
                imgPos: "50% 25%",
              },
              {
                kicker: "ABOUT THE LEAGUE",
                title: "ORGANIZED. COMPETITIVE. BUILT DIFFERENT.",
                body: "A real league experience with structure, refs, stats, leaders, and awards.",
                cta: "LEARN MORE",
                href: "/league/about",
                img: "/promostrip2.jpg",
                imgPos: "50% 30%",
              },
              {
                kicker: "STANDINGS + STATS",
                title: "FOLLOW THE RACE ALL SEASON",
                body: "Schedules, scores, standings, leaders, and playoffs — updated weekly.",
                cta: "VIEW STANDINGS",
                href: "/standings",
                img: "/promostrip3.jpg",
                imgPos: "50% 20%",
              },
            ].map((x, i) => {
              const reverse = i % 2 === 1;

              return (
                <div
                  key={x.title}
                  className="overflow-hidden rounded-2xl border border-[color:var(--mrl-border)] bg-[color:var(--mrl-panel)]"
                >
                  <div
                    className={`grid md:grid-cols-2 ${
                      reverse ? "md:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    {/* IMAGE (shows on mobile too) */}
                    <div className="relative h-56 sm:h-72 md:h-auto">
                      <img
                        src={x.img}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover"
                        style={{ objectPosition: x.imgPos }}
                      />
                      <div className="absolute inset-0 bg-black/45" />

                      {/* gradient should flip depending on which side the image is on */}
                      <div
                        className={`absolute inset-0 ${
                          reverse
                            ? "bg-gradient-to-l from-black/60 via-transparent to-transparent"
                            : "bg-gradient-to-r from-black/60 via-transparent to-transparent"
                        }`}
                      />
                    </div>

                    {/* TEXT */}
                    <div className="flex flex-col justify-center p-8 md:p-10">
                      <div className="text-xs font-black tracking-[0.28em] text-[color:var(--mrl-goldSoft)]">
                        {x.kicker}
                      </div>

                      <h3 className="mt-2 text-3xl font-black tracking-[0.02em] text-white">
                        {x.title}
                      </h3>

                      <p className="mt-3 max-w-xl text-sm font-semibold text-white/70">
                        {x.body}
                      </p>

                      <div className="mt-6">
                        <a
                          href={x.href}
                          className="inline-flex items-center justify-center rounded-xl bg-[color:var(--mrl-gold)] px-5 py-3 text-sm font-black text-black hover:opacity-90 transition"
                        >
                          {x.cta}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}