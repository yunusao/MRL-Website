export type TeamRow = { rank: number; team: string; w: number; l: number; pct: string };
export type Leader = { label: string; name: string; team: string; value: string; sub?: string };
export type Game = { day: string; time: string; home: string; away: string; division?: string };

export const STANDINGS_SAMPLE: TeamRow[] = [
  { rank: 1, team: "Black Mamba", w: 8, l: 1, pct: ".889" },
  { rank: 2, team: "The Dynasty", w: 7, l: 2, pct: ".778" },
  { rank: 3, team: "Blue Ballers", w: 6, l: 3, pct: ".667" },
  { rank: 4, team: "Glebe", w: 6, l: 3, pct: ".667" },
  { rank: 5, team: "Lob Mob", w: 5, l: 4, pct: ".556" },
  { rank: 6, team: "Cobra Kai", w: 5, l: 4, pct: ".556" },
];

export const LEADERS_SAMPLE: Leader[] = [
  { label: "Points / Game", name: "Izaiah Louro", team: "The Dynasty", value: "28.0", sub: "PPG" },
  { label: "Assists / Game", name: "Amir M", team: "That Team 2.0", value: "6.0", sub: "APG" },
  { label: "Rebounds / Game", name: "Mike Mortley", team: "That Team 2.0", value: "10.3", sub: "RPG" },
];

export const NEXT_GAMES_SAMPLE: Game[] = [
  { day: "Sun", time: "7:00 PM", home: "That Team 2", away: "Wthellys", division: "Competitive" },
  { day: "Sun", time: "8:00 PM", home: "Randoms", away: "Blue Ballers", division: "Elite" },
  { day: "Sun", time: "9:00 PM", home: "WaxOnWaxOff", away: "Lob Mob", division: "Competitive" },
];