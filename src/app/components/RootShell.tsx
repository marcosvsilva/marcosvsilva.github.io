import '../styles/globals.css';

import { Inter } from 'next/font/google';

import { getDictionary, Lang } from '../i18n/dictionaries';
import Footer from './Footer';
import Header from './Header';

const inter = Inter({ subsets: ['latin'] });

const themeScript = `
  try {
    var stored = window.localStorage.isDarkMode;
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'true' || (stored === undefined && prefersDark)) document.documentElement.classList.add('dark');
  } catch (e) {}
`;

export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html
      lang={getDictionary(lang).locale.htmlLang}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={inter.className}>
        <div className="fixed inset-0 flex justify-center sm:px-8">
          <div className="flex w-full max-w-7xl lg:px-8">
            <div className="w-full bg-white ring-1 ring-zinc-100 dark:bg-zinc-900 dark:ring-zinc-300/20" />
          </div>
        </div>
        <Header />
        <div className="relative">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
