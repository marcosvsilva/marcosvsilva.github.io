import type { Metadata } from 'next';

import { getDictionary, Lang, languages, localePath } from './dictionaries';

export function siteMetadata(lang: Lang): Metadata {
  const t = getDictionary(lang);
  return {
    metadataBase: new URL('https://mrsilva.dev'),
    title: { default: 'Marcos Silva', template: '%s | Marcos Silva' },
    description: t.meta.description,
    applicationName: 'Marcos Silva',
    openGraph: {
      type: 'website',
      siteName: 'Marcos Silva',
      title: 'Marcos Silva',
      description: t.meta.description,
      locale: t.locale.ogLocale,
      images: [{ url: '/og.jpg', alt: 'Marcos Silva' }],
    },
    twitter: { card: 'summary', creator: '@MarcosVVSilva' },
  };
}

export function pageAlternates(lang: Lang, path: string): Metadata['alternates'] {
  return {
    canonical: localePath(lang, path),
    languages: Object.fromEntries(languages.map((code) => [getDictionary(code).locale.htmlLang, localePath(code, path)])),
  };
}
