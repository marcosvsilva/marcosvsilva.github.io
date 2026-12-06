import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import RootShell from '../components/RootShell';
import { isLang, languages } from '../i18n/dictionaries';
import { siteMetadata } from '../i18n/metadata';

type Props = { params: { lang: string }; children: React.ReactNode };

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export function generateMetadata({ params }: Omit<Props, 'children'>): Metadata {
  return isLang(params.lang) ? siteMetadata(params.lang) : {};
}

export default function Layout({ params, children }: Props) {
  if (!isLang(params.lang)) notFound();
  return <RootShell lang={params.lang}>{children}</RootShell>;
}
