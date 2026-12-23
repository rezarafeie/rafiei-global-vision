import { useCallback, useEffect, useRef, useState } from 'react';

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Turns scrolling through a tall section into a story of `steps` scenes.
 * The section gets `--p` (0 to 1 over the whole story) and `--s` (0 to 1 inside the current scene),
 * so movement stays in CSS and React only renders when the scene changes.
 */
export const useScrollStory = <T extends HTMLElement>(steps: number) => {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = ref.current;
      if (!section) return;
      const { top, height } = section.getBoundingClientRect();
      const progress = clamp(-top / Math.max(1, height - window.innerHeight));
      const current = Math.min(steps - 1, Math.floor(progress * steps));
      section.style.setProperty('--p', progress.toFixed(4));
      section.style.setProperty('--s', (progress * steps - current).toFixed(4));
      setStep(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [steps]);

  const goTo = useCallback(
    (index: number) => {
      const section = ref.current;
      if (!section) return;
      const start = section.getBoundingClientRect().top + window.scrollY;
      const travel = section.offsetHeight - window.innerHeight;
      window.scrollTo({ top: start + (travel * (index + 0.55)) / steps });
    },
    [steps],
  );

  return { ref, step, goTo };
};
