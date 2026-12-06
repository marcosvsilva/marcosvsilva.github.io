import type { Metadata } from 'next';

import { Lang } from '../../../i18n/dictionaries';
import { pageAlternates } from '../../../i18n/metadata';
import { getNote, getNotes, hasPage } from '../../../lib/notes';
import NoteView from '../../../views/NoteView';

type Props = { params: { lang: Lang; slug: string } };

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: Lang } }) {
  return getNotes(params.lang)
    .filter(hasPage)
    .map((note) => ({ slug: note.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const note = getNote(params.lang, params.slug);
  return { title: note?.title, description: note?.summary, alternates: pageAlternates(params.lang, `/work/${params.slug}`) };
}

export default function Page({ params }: Props) {
  return (
    <NoteView
      lang={params.lang}
      slug={params.slug}
    />
  );
}
