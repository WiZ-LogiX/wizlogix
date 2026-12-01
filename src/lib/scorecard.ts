export const weights = {
  budget: 30,
  urgency: 25,
  intent: 25,
  completeness: 20,
} as const;

export type ScoreKey = keyof typeof weights;

export type DemoState = {
  id: "qualified" | "escalated" | "cold";
  points: Record<ScoreKey, number>;
  killArmed: boolean;
};

export const demoStates: DemoState[] = [
  {
    id: "qualified",
    points: { budget: 24, urgency: 18, intent: 25, completeness: 15 },
    killArmed: true,
  },
  {
    id: "escalated",
    points: { budget: 28, urgency: 25, intent: 25, completeness: 16 },
    killArmed: true,
  },
  {
    id: "cold",
    points: { budget: 2, urgency: 3, intent: 0, completeness: 3 },
    killArmed: false,
  },
];

export function total(points: Record<ScoreKey, number>): number {
  return Object.values(points).reduce((sum, value) => sum + value, 0);
}

export function verdictOf(score: number, killTripped: boolean): "qualified" | "escalated" | "cold" {
  if (killTripped || score < 50) return "cold";
  if (score >= 90) return "escalated";
  return "qualified";
}
