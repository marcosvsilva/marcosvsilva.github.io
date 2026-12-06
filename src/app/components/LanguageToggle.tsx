'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { getDictionary, langFromPath, languages, localePath, stripLang } from '../i18n/dictionaries';

function LanguageToggle() {
  const pathname = usePathname();
  const current = langFromPath(pathname);
  const basePath = stripLang(pathname);

  return (
    <div
      role="group"
      aria-label={getDictionary(current).language}
      className="flex items-center rounded-full bg-white/90 px-1.5 text-sm font-semibold shadow-lg shadow-zinc-800/5 ring-1 ring-zinc-900/5 backdrop-blur dark:bg-zinc-800/90 dark:ring-white/10"
    >
      {languages.map((lang) => (
        <Link
          key={lang}
          href={localePath(lang, basePath)}
          hrefLang={getDictionary(lang).locale.htmlLang}
          title={getDictionary(lang).locale.name}
          aria-current={lang === current ? 'true' : undefined}
          className={clsx(
            'px-2 py-2 uppercase',
            lang === current ? 'text-teal-500 dark:text-teal-400' : 'text-zinc-500 hover:text-teal-500 dark:text-zinc-400',
          )}
        >
          {lang}
        </Link>
      ))}
    </div>
  );
}

export default LanguageToggle;
