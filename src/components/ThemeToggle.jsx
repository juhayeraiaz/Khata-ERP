import { useState } from 'react';
import { LuMoon, LuSun } from 'react-icons/lu';
import { useErp } from '../lib/context';

const root = document.documentElement;

/** index.html sets the first theme before anything is painted; this switches it. */
export function ThemeToggle() {
  const { t } = useErp();
  const [theme, setTheme] = useState(root.dataset.theme === 'dark' ? 'dark' : 'light');
  const next = theme === 'dark' ? 'light' : 'dark';
  const label = next === 'dark' ? t('Dark theme') : t('Light theme');

  const change = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem('khata:theme', next);
    } catch {
      // Storage blocked: the theme lasts for this visit.
    }
    setTheme(next);
  };

  return (
    <button type="button" className="k-theme" onClick={change} aria-label={label} title={label}>
      {next === 'light' ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
    </button>
  );
}
