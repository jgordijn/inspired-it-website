import { useEffect, useState } from 'react';

/** Same storage contract as `ThemeToggle`, without its markup, so each variant can style its own control. */
export function useTheme(): { isDark: boolean; toggle: () => void } {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setIsDark(root.classList.contains('dark'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', next);
    const systemIsDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (next === systemIsDark) localStorage.removeItem('theme');
    else localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return { isDark, toggle };
}
