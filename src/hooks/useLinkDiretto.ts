import { useEffect } from 'react';

/** Porta alla sezione o apre il progetto indicato nell'indirizzo, per esempio #lexi. */
export function useLinkDiretto() {
  useEffect(() => {
    const vai = () => {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!el) return;
      if (el instanceof HTMLDetailsElement) el.open = true;
      el.scrollIntoView();
    };
    vai();
    addEventListener('hashchange', vai);
    return () => removeEventListener('hashchange', vai);
  }, []);
}
