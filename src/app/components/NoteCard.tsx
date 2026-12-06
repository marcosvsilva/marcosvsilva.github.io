import { getDictionary, Lang } from '../i18n/dictionaries';
import { formatDate, Note, noteHref } from '../lib/notes';
import Card from './Card';

interface NoteCardProps {
  note: Note;
  lang: Lang;
  withDateColumn?: boolean;
}

function NoteCard({ note, lang, withDateColumn = false }: NoteCardProps) {
  const t = getDictionary(lang).work;
  const href = noteHref(note, lang);
  const date = formatDate(note, lang);

  const card = (
    <Card
      as={withDateColumn ? 'div' : 'article'}
      className={withDateColumn ? 'md:col-span-3' : undefined}
    >
      <Card.Title href={href}>{note.title}</Card.Title>
      <Card.Eyebrow
        as="time"
        decorate
        className={withDateColumn ? 'md:hidden' : undefined}
      >
        {date}
      </Card.Eyebrow>
      <Card.Description>{note.summary}</Card.Description>
      {href && <Card.Cta>{note.link ? t.readArticle : t.readMore}</Card.Cta>}
    </Card>
  );

  if (!withDateColumn) return card;

  return (
    <article className="md:grid md:grid-cols-4 md:items-baseline">
      {card}
      <Card.Eyebrow
        as="time"
        className="mt-1 hidden md:block"
      >
        {date}
      </Card.Eyebrow>
    </article>
  );
}

export default NoteCard;
