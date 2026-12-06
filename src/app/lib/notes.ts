import fs from 'fs';
import path from 'path';

import { getDictionary, Lang, localePath } from '../i18n/dictionaries';

export interface Note {
  slug: string;
  title: string;
  date: string;
  summary: string;
  link?: string;
  ongoing: boolean;
  body: string;
}

const notesDir = path.join(process.cwd(), 'src', 'content', 'notes');

function parse(slug: string, raw: string): Note {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error(`Note ${slug} has no front matter`);

  const fields: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const separator = line.indexOf(':');
    if (separator > 0) fields[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
  }

  return {
    slug,
    title: fields.title,
    date: fields.date,
    summary: fields.summary,
    link: fields.link,
    ongoing: fields.ongoing === 'true',
    body: match[2].trim(),
  };
}

export function getNotes(lang: Lang): Note[] {
  const dir = path.join(notesDir, lang);
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => parse(file.replace(/\.md$/, ''), fs.readFileSync(path.join(dir, file), 'utf8')))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getNote(lang: Lang, slug: string): Note | undefined {
  return getNotes(lang).find((note) => note.slug === slug);
}

export function hasPage(note: Note): boolean {
  return note.body.length > 0;
}

export function noteHref(note: Note, lang: Lang): string | undefined {
  if (note.link) return note.link;
  if (!hasPage(note)) return undefined;
  return localePath(lang, `/work/${note.slug}`);
}

export function formatDate(note: Note, lang: Lang): string {
  const [year, month] = note.date.split('-').map(Number);
  if (!note.ongoing) return String(year);

  const dictionary = getDictionary(lang);
  const name = new Date(Date.UTC(year, month - 1, 1)).toLocaleString(dictionary.locale.htmlLang, { month: 'long', timeZone: 'UTC' });
  return `${name.charAt(0).toUpperCase()}${name.slice(1)}, ${year} — ${dictionary.resume.present}`;
}
