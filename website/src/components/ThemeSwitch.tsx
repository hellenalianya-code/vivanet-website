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
        <button key={t} type="button" aria-pressed={theme === t} onClick={() => choose(t)} aria-label={t === 'light' ? 'Light mode' : 'Dark mode'} title={t === 'light' ? 'Light mode' : 'Dark mode'}>
          {t === 'light' ? (
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M20.4 14.6A8.6 8.6 0 0 1 9.4 3.6a.6.6 0 0 0-.8-.7A9.6 9.6 0 1 0 21.1 15.4a.6.6 0 0 0-.7-.8z" />
            </svg>
          )}
        </button>
      ))}
    </div>
  );
}
