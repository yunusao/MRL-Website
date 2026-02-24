export type Division = "Competitive" | "Elite";

export type Game = {
  id: string;
  away: string;
  home: string;
  division: Division;
  dateLabel: string; // e.g. "SUN MAR 1"
  timeLabel: string; // e.g. "7:00PM"
  facility: string;  // e.g. "Montpetit Hall"
};

export const SCHEDULE: Game[] = [
  { id: "g1", away: "That Team 2.0", home: "Wthellys", division: "Competitive", dateLabel: "SUN MAR 1", timeLabel: "7:00PM", facility: "Montpetit Hall" },
  { id: "g2", away: "Dfb takeover", home: "Wolves", division: "Elite", dateLabel: "SUN MAR 1", timeLabel: "7:00PM", facility: "Montpetit Hall" },
  { id: "g3", away: "The dynasty", home: "Goon squad", division: "Competitive", dateLabel: "SUN MAR 1", timeLabel: "7:00PM", facility: "Montpetit Hall" },
  { id: "g4", away: "Randoms", home: "QUANDALE", division: "Competitive", dateLabel: "SUN MAR 1", timeLabel: "8:00PM", facility: "Montpetit Hall" },
  { id: "g5", away: "Blue Ballers", home: "Black Mamba", division: "Elite", dateLabel: "SUN MAR 1", timeLabel: "8:00PM", facility: "Montpetit Hall" },
  { id: "g6", away: "The Neatway", home: "CLIPS", division: "Competitive", dateLabel: "SUN MAR 1", timeLabel: "8:00PM", facility: "Montpetit Hall" },
  { id: "g7", away: "WaxOnWaxOff", home: "Bench Mob Elite", division: "Competitive", dateLabel: "SUN MAR 1", timeLabel: "9:00PM", facility: "Montpetit Hall" },
  { id: "g8", away: "Lob Mob", home: "Glebe", division: "Competitive", dateLabel: "SUN MAR 1", timeLabel: "9:00PM", facility: "Montpetit Hall" },
  { id: "g9", away: "cobra kai", home: "MBK", division: "Competitive", dateLabel: "SUN MAR 1", timeLabel: "9:00PM", facility: "Montpetit Hall" },
];