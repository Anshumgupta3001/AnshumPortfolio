import { createContext, useContext } from "react";

// The tone of the surface that text sits on: "light" | "dark" | "accent".
// BentoCard and the dark sections provide it; Pill and the Text components
// read it, so text colours always follow the background they are on.
export const ToneContext = createContext("light");

export function useTone() {
  return useContext(ToneContext);
}
