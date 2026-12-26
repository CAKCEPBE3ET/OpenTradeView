import { useEffect, useState } from "react";

/**
 * Checks if the current browser tab is hidden in the background.
 */
export function isTabHidden(): boolean {
  return typeof document !== "undefined" && document.visibilityState === "hidden";
}

/**
 * Subscribe to tab visibility changes (including visibilitychange & pagehide / pageshow）。
 */
export function subscribeTabVisibility(listener: (hidden: boolean) => void): () => void {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return () => undefined;
  }
  let lastHidden = isTabHidden();
  const emit = (hidden: boolean) => {
    if (hidden === lastHidden) return;
    lastHidden = hidden;
    listener(hidden);
  };
  const onVisibility = () => emit(document.visibilityState === "hidden");
  const onPageHide = () => emit(true);
  const onPageShow = () => emit(document.visibilityState === "hidden");

  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("pagehide", onPageHide);
  window.addEventListener("pageshow", onPageShow);
  return () => {
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pagehide", onPageHide);
    window.removeEventListener("pageshow", onPageShow);
  };
}

/**
 * responds to browser tab background hidden state React Hook。
 */
export function useTabHidden(): boolean {
  const [hidden, setHidden] = useState<boolean>(() => isTabHidden());
  useEffect(() => {
    setHidden(isTabHidden());
    return subscribeTabVisibility(setHidden);
  }, []);
  return hidden;
}
