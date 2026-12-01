import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';
const KEY = 'vivanet-theme';

/** Light/Dark switch. The choice is stored in localStorage and applied before first paint by index.html. */
export default function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    if (document.documentElement.getAttribute('data-theme') === 'dark') setTheme('dark');
  }, []);

  const choose = (t: Theme) => {
    setTheme(t);
    document.documentElement.setAttribute('data-theme', t);
    try {
      localStorage.setItem(KEY, t);
    } catch {
      /* storage unavailable: the theme still applies for this visit */
    }
  };

  return (
    <div className="theme" role="group" aria-label="Colour theme">
      {(['light', 'dark'] as const).map((t) => (
        <button key={t} type="button" aria-pressed={theme === t} onClick={() => choose(t)}>
          {t === 'light' ? 'Light' : 'Dark'}
        </button>
      ))}
    </div>
  );
}
