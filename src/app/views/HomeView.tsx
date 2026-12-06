import Link from 'next/link';

import Container from '../components/Container';
import NoteCard from '../components/NoteCard';
import Resume from '../components/Resume';
import { getDictionary, Lang, localePath } from '../i18n/dictionaries';
import CustomSocialIcon from '../images/icons/CustomSocialIcon';
import { getNotes } from '../lib/notes';

export default function HomeView({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const latest = getNotes(lang).slice(0, 3);

  return (
    <main>
      <Container className="mt-9">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl">{t.home.title}</h1>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">{t.home.intro}</p>
          <div className="mt-6 flex gap-6">
            <CustomSocialIcon
              url="mailto:mvrsilva.dev@gmail.com"
              ariaLabel={t.social.email}
            />
            <CustomSocialIcon
              url="https://x.com/MarcosVVSilva"
              network="x"
              ariaLabel={t.social.x}
            />
            <CustomSocialIcon
              url="https://www.instagram.com/marcosvvsilva/"
              ariaLabel={t.social.instagram}
            />
            <CustomSocialIcon
              url="https://github.com/marcosvsilva"
              ariaLabel={t.social.github}
            />
            <CustomSocialIcon
              url="https://www.linkedin.com/in/marcos-v-silva/"
              ariaLabel={t.social.linkedin}
            />
          </div>
        </div>
      </Container>
      <Container className="mt-24 md:mt-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-16">
            {latest.map((note) => (
              <NoteCard
                key={note.slug}
                note={note}
                lang={lang}
              />
            ))}
            <Link
              href={localePath(lang, '/work')}
              className="text-sm font-medium text-teal-500 hover:text-teal-600 dark:text-teal-400"
            >
              {t.home.seeAll}
            </Link>
          </div>
          <div className="space-y-10 lg:pl-16 xl:pl-24">
            <Resume lang={lang} />
          </div>
        </div>
      </Container>
    </main>
  );
}
