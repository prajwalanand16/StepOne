export interface MilestoneRange {
  min: number;
  max: number;
  bg: string;
  text: string;
  name: string;
}

export const MILESTONES: MilestoneRange[] = [
  { min: 0, max: 499, bg: "#0D0D0D", text: "#FFFFFF", name: "Deep Obsidian" },
  { min: 500, max: 999, bg: "#0A0F2E", text: "#C8D6FF", name: "Midnight Navy" },
  { min: 1000, max: 1499, bg: "#0B1A0F", text: "#A8F0B8", name: "Forest Onyx" },
  { min: 1500, max: 1999, bg: "#1A0A0F", text: "#FFB3C6", name: "Deep Bordeaux" },
  { min: 2000, max: 2499, bg: "#1A0A2E", text: "#D4B3FF", name: "Royal Plum" },
  { min: 2500, max: 2999, bg: "#1F0F00", text: "#FFD4A3", name: "Burnt Sienna" },
  { min: 3000, max: 3499, bg: "#001A1A", text: "#A0FFEE", name: "Dark Teal" },
  { min: 3500, max: 3999, bg: "#1A1015", text: "#FFD6E8", name: "Charcoal Rose" },
  { min: 4000, max: 4499, bg: "#101520", text: "#C0D8FF", name: "Deep Slate" },
  { min: 4500, max: 4999, bg: "#0A1A10", text: "#BBFFCC", name: "Obsidian Green" },
  { min: 5000, max: Infinity, bg: "#1A1400", text: "#FFE87C", name: "Champagne Gold" },
];

export function getMilestone(steps: number): MilestoneRange {
  return MILESTONES.find(m => steps >= m.min && steps <= m.max) || MILESTONES[0];
}
