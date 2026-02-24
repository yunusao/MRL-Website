export const TEAM_LOGO: Record<string, string> = {
  "That Team 2.0": "/teams/ThatTeam2.0.png",
  "Wthellys": "/teams/Wthellys.png",
  "Dfb takeover": "/teams/DfbTakeover.png",
  "Wolves": "/teams/Wolves.png",
  "The dynasty": "/teams/TheDynasty.png",
  "Goon squad": "/teams/GoonSquad.png",
  "Randoms": "/teams/Randoms.png",
  "QUANDALE": "/teams/Quandale.png",
  "Blue Ballers": "/teams/BlueBallers.png",
  "Black Mamba": "/teams/BlackMamba.png",
  "The Neatway": "/teams/TheNeatway.png",
  "CLIPS": "/teams/Clips.png",
  "WaxOnWaxOff": "/teams/WaxOnWaxOff.png",
  "Bench Mob Elite": "/teams/BenchMobElite.png",
  "Lob Mob": "/teams/LobMob.png",
  "Glebe": "/teams/Glebe.png",
  "cobra kai": "/teams/CobraKai.png",
  "MBK": "/teams/Mbk.png",
};

// helper: fallback if missing
export function logoFor(team: string) {
  return TEAM_LOGO[team] ?? "/teams/_default.png";
}