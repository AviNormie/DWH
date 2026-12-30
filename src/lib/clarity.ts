// Microsoft Clarity custom events (used as funnel steps in the Clarity dashboard).
// No-op when Clarity isn't loaded (no project ID set, ad blocker, SSR).
export const clarityEvent = (name: string) => {
  if (typeof window === 'undefined') return;
  (window as Window & { clarity?: (...args: string[]) => void }).clarity?.('event', name);
};
