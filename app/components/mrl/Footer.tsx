import { MRL_LINKS } from "@/lib/mrlLinks";

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--mrl-border)] bg-black/60">
      <div className="mx-auto w-full max-w-6xl px-5 py-10 text-sm text-white/65">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-semibold text-white/85">Mamba Rec League</div>
            <div className="mt-1 text-xs text-white/55">Competitive men’s basketball.</div>
          </div>
          <div className="flex flex-wrap gap-4 text-xs">
            <a className="hover:text-white" href={MRL_LINKS.leagueAbout} target="_blank" rel="noreferrer">About</a>
            <a className="hover:text-white" href={MRL_LINKS.leagueRules} target="_blank" rel="noreferrer">Rules</a>
            <a className="hover:text-white" href={MRL_LINKS.leagueMedia} target="_blank" rel="noreferrer">Media</a>
            <a className="hover:text-white" href={MRL_LINKS.leagueContact} target="_blank" rel="noreferrer">Contact</a>
          </div>
        </div>
        <div className="mt-8 text-xs text-white/45">© {new Date().getFullYear()} Mamba Rec League. All rights reserved.</div>
      </div>
    </footer>
  );
}