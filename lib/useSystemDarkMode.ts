import { useSyncExternalStore } from 'react';

const query = '(prefers-color-scheme: dark)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

// Canvas charts need to redraw when the system palette changes.
export function useSystemDarkMode() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}
