export interface Scenario {
  id: "delivery" | "estimate";
  day: string;
  question: string;
  facts: string[];
  constraints: string[];
  goal: string;
}
export const delivery: Scenario, estimate: Scenario;
