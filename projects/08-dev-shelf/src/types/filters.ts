import type { Resource, Level } from "./resource";

type FilterAction =
  "setQuery" |
  "setKind" |
  "toggleLevel" |
  "toggleFavorites" |
  "setDuration" |
  "reset"

export type DurationFilter =
  | { mode: "any" }
  | { mode: "max"; minutes: number }
  | { mode: "range"; min: number; max: number };

export interface Filters {
  query: string;
  kind: Resource["kind"] | "all";
  levels: Level[];
  onlyFavorites: boolean;
  duration: DurationFilter;
}

export function filtersReducer(state: Filters, action: FilterAction): Filters {
  
}