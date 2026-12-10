import useMediaQuery from "./useMediaQuery";

// True when the primary input can't hover or isn't precise (phones, tablets).
export default function useIsTouch() {
  return useMediaQuery("(hover: none), (pointer: coarse)");
}
