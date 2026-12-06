import type { Metadata } from 'next';

import { getDictionary, Lang } from '../../i18n/dictionaries';
import { pageAlternates } from '../../i18n/metadata';
import WorkView from '../../views/WorkView';

type Props = { params: { lang: Lang } };

export function generateMetadata({ params }: Props): Metadata {
  return { title: getDictionary(params.lang).nav.work, alternates: pageAlternates(params.lang, '/work') };
}

export default function Page({ params }: Props) {
  return <WorkView lang={params.lang} />;
}
