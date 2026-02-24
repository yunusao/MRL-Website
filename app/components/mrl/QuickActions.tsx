import { MRL_LINKS } from "@/lib/mrlLinks";

const actions = [
  { title: "Register", desc: "Secure your spot for the season.", href: MRL_LINKS.register },
  { title: "Schedule", desc: "Upcoming matchups & times.", href: MRL_LINKS.schedule },
  { title: "Standings", desc: "Rankings & records.", href: MRL_LINKS.standings },
  { title: "Leaders", desc: "Top performers this season.", href: MRL_LINKS.leaders },
];

export default function QuickActions() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {actions.map((a) => (
        <a
          key={a.title}
          href={a.href}
          target="_blank"
          rel="noreferrer"
          className="group rounded-2xl border border-[color:var(--mrl-border)] bg-[color:var(--mrl-panel)] p-5 hover:border-[color:var(--mrl-gold)]/50 transition"
        >
          <div className="text-sm font-semibold">{a.title}</div>
          <div className="mt-1 text-xs text-white/60">{a.desc}</div>
          <div className="mt-4 text-xs text-[color:var(--mrl-goldSoft)] opacity-0 group-hover:opacity-100 transition">
            Open →
          </div>
        </a>
      ))}
    </section>
  );
}