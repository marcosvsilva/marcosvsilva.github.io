import { usePathname } from 'next/navigation';
import React from 'react';

import { getDictionary, langFromPath, localePath } from '../../i18n/dictionaries';
import NavItem from './NavItem';

function DesktopNavigation({ ...props }) {
  const lang = langFromPath(usePathname());
  const t = getDictionary(lang).nav;

  return (
    <nav {...props}>
      <ul className="flex rounded-full bg-white/90 px-3 text-sm font-medium text-zinc-800 shadow-lg shadow-zinc-800/5 ring-1 ring-zinc-900/5 backdrop-blur dark:bg-zinc-800/90 dark:text-zinc-200 dark:ring-white/10">
        <NavItem
          link={localePath(lang, '/')}
          exact
        >
          {t.home}
        </NavItem>
        <NavItem link={localePath(lang, '/about')}>{t.about}</NavItem>
        <NavItem link={localePath(lang, '/work')}>{t.work}</NavItem>
      </ul>
    </nav>
  );
}

export default DesktopNavigation;
