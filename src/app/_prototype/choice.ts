// PROTOTYPE, throwaway: shared by the server page and the client components.
export const KEYS = ["A", "B", "C"] as const;
export type Key = (typeof KEYS)[number];
export type Choice = { variant: Key; palette: Key; type: Key; shape: Key };
