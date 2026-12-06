import type { Metadata } from 'next';

import { getDictionary, Lang } from '../../i18n/dictionaries';
import { pageAlternates } from '../../i18n/metadata';
import AboutView from '../../views/AboutView';

type Props = { params: { lang: Lang } };

export function generateMetadata({ params }: Props): Metadata {
  return { title: getDictionary(params.lang).nav.about, alternates: pageAlternates(params.lang, '/about') };
}

export default function Page({ params }: Props) {
  return <AboutView lang={params.lang} />;
}
