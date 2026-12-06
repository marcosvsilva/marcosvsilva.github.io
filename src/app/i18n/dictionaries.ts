import en from './en.json';
import pt from './pt.json';

const dictionaries = { en, pt };

export type Lang = keyof typeof dictionaries;
export type Dictionary = typeof en;

export const languages = Object.keys(dictionaries) as Lang[];
export const defaultLang: Lang = 'en';

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in dictionaries;
}

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

export function localePath(lang: Lang, path: string): string {
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

export function langFromPath(pathname: string): Lang {
  const segment = pathname.split('/')[1];
  return isLang(segment) ? segment : defaultLang;
}

export function stripLang(pathname: string): string {
  const segment = pathname.split('/')[1];
  if (!isLang(segment)) return pathname;
  return pathname.slice(segment.length + 1) || '/';
}
