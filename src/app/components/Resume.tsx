import React, { ReactNode } from 'react';

import { getDictionary, Lang } from '../i18n/dictionaries';
import BriefcaseIcon from '../images/icons/BriefcaseIcon';
import Aliare from '../images/logos/Aliare';
import Ceia from '../images/logos/Ceia';
import Jave from '../images/logos/Jave';
import Siacon from '../images/logos/Siacon';
import Softworks from '../images/logos/Softworks';
import Ufg from '../images/logos/Ufg';

interface ResumeRole {
  company: string;
  title: string;
  logo: () => ReactNode;
  start: string;
  end: string;
}

function Resume({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).resume;
  const resume: ResumeRole[] = [
    {
      company: 'Softworks.com',
      title: t.roles.softworks,
      logo: () => <Softworks />,
      start: '2023',
      end: t.present,
    },
    {
      company: 'CEIA - Center of Excellence in AI',
      title: t.roles.ceia,
      logo: () => <Ceia />,
      start: '2020',
      end: '2023',
    },
    {
      company: t.ufg,
      title: t.roles.ufg,
      logo: () => <Ufg />,
      start: '2019',
      end: '2021',
    },
    {
      company: 'Aliare',
      title: t.roles.software,
      logo: () => <Aliare />,
      start: '2017',
      end: '2019',
    },
    {
      company: 'Siacon',
      title: t.roles.software,
      logo: () => <Siacon />,
      start: '2017',
      end: '2017',
    },
    {
      company: 'Jave Informática',
      title: t.roles.software,
      logo: () => <Jave />,
      start: '2013',
      end: '2016',
    },
  ];

  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">{t.title}</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {resume.map((role, roleIndex) => (
          <li
            key={roleIndex}
            className="flex gap-4"
          >
            <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              {role.logo()}
            </div>
            <dl className="flex flex-auto flex-wrap gap-x-2">
              <dt className="sr-only">Company</dt>
              <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">{role.company}</dd>
              <dt className="sr-only">Role</dt>
              <dd className="text-xs text-zinc-500 dark:text-zinc-400">{role.title}</dd>
              <dt className="sr-only">Date</dt>
              <dd
                className="ml-auto text-xs text-zinc-400 dark:text-zinc-500"
                aria-label={`${role.start} until ${role.end}`}
              >
                <time dateTime={role.start}>{role.start}</time> <span aria-hidden="true">—</span> <time dateTime={role.end}>{role.end}</time>
              </dd>
            </dl>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Resume;
