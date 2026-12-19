import { useEffect } from 'react';

/** Fa comparire gli elementi con classe "appare" quando entrano nello schermo. */
export function useDissolvenza() {
  useEffect(() => {
    const osservatore = new IntersectionObserver(
      (voci) => {
        for (const voce of voci) {
          if (!voce.isIntersecting) continue;
          voce.target.classList.add('visibile');
          osservatore.unobserve(voce.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('.appare').forEach((el) => osservatore.observe(el));
    return () => osservatore.disconnect();
  }, []);
}
