import type { Metadata } from 'next';

import { Lang } from '../i18n/dictionaries';
import { pageAlternates } from '../i18n/metadata';
import HomeView from '../views/HomeView';

type Props = { params: { lang: Lang } };

export function generateMetadata({ params }: Props): Metadata {
  return { alternates: pageAlternates(params.lang, '/') };
}

export default function Page({ params }: Props) {
  return <HomeView lang={params.lang} />;
}
