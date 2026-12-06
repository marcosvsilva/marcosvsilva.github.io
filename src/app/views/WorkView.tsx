import Container from '../components/Container';
import NoteCard from '../components/NoteCard';
import { getDictionary, Lang } from '../i18n/dictionaries';
import { getNotes } from '../lib/notes';

export default function WorkView({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).work;
  const notes = getNotes(lang);

  return (
    <Container className="mt-16 sm:mt-32">
      <header className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl">{t.title}</h1>
        <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">{t.intro}</p>
      </header>
      <div className="mt-16 sm:mt-20">
        <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
          <div className="flex max-w-3xl flex-col space-y-16">
            {notes.map((note) => (
              <NoteCard
                key={note.slug}
                note={note}
                lang={lang}
                withDateColumn
              />
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
