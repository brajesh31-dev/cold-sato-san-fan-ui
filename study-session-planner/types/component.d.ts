/** DOM selectors for the Study Session Planner panel. These are not a network API. */
export type ControlId = "task" | "minutes" | "budget" | "add";
export type OutputId = "summary" | "tasks" | "status";
export type ComponentSlug = "study-session-planner";
export type FixtureAction = {kind: "click"; selector: string} | {kind: "value"; selector: string; value: string};
export interface ExampleScenario {
  component: ComponentSlug;
  title: string;
  description: string;
  actions: FixtureAction[];
  expected: {selector: string; text: string};
}
export interface InitialControlState {
  value: string | null;
  checked: boolean | null;
  disabled: boolean;
}
export interface InitialState {
  summary: string;
  status: string;
  controls: Partial<Record<ControlId, InitialControlState>>;
}
