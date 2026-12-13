type UmamiTracker = {
  track: (name: string, data?: Record<string, string>) => void;
};

function tracker(): UmamiTracker | null {
  if (typeof window === "undefined") return null;
  const umami = (window as Window & { umami?: UmamiTracker }).umami;
  if (!umami || typeof umami.track !== "function") return null;
  return umami;
}

// The deferred tracker can still be loading on a direct visit. Retry until it answers.
export function trackEvent(name: string, data: Record<string, string>) {
  if (typeof window === "undefined") return;
  const send = () => {
    const umami = tracker();
    if (!umami) return false;
    umami.track(name, data);
    return true;
  };
  if (send()) return;
  let tries = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    if (send() || tries >= 20) window.clearInterval(timer);
  }, 250);
}
