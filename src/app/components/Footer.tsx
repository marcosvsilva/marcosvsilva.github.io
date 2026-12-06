'use client';

import { usePathname } from 'next/navigation';

import { getDictionary, langFromPath, localePath } from '../i18n/dictionaries';
import Container from './Container';
import NavItem from './navigation/NavItem';

function Footer() {
  const currentYear = new Date().getFullYear();
  const lang = langFromPath(usePathname());
  const t = getDictionary(lang);

  return (
    <footer className="mt-32">
      <Container.Outer>
        <div className="border-t border-zinc-100 pb-16 pt-10 dark:border-zinc-700/40">
          <Container.Inner>
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="-mx-3 flex text-sm font-medium text-zinc-800 dark:text-zinc-200">
                <NavItem
                  link={localePath(lang, '/')}
                  exact
                >
                  {t.nav.home}
                </NavItem>
                <NavItem link={localePath(lang, '/about')}>{t.nav.about}</NavItem>
                <NavItem link={localePath(lang, '/work')}>{t.nav.work}</NavItem>
              </div>
              <p className="text-sm text-zinc-400 dark:text-zinc-500">
                &copy; {currentYear} Marcos Silva. {t.footer.rights}
              </p>
            </div>
          </Container.Inner>
        </div>
      </Container.Outer>
    </footer>
  );
}

export default Footer;
