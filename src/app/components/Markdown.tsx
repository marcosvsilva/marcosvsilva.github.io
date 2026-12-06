import Link from 'next/link';
import { ReactNode } from 'react';

function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      <Link
        key={match.index}
        href={match[2]}
        className="font-medium text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
      >
        {match[1]}
      </Link>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function Markdown({ source }: { source: string }) {
  const blocks = source.split(/\n\s*\n/);

  return (
    <div className="mt-8 space-y-6 text-base leading-7 text-zinc-600 dark:text-zinc-400">
      {blocks.map((block, index) => {
        const lines = block.trim().split('\n');

        if (lines[0].startsWith('## ')) {
          return (
            <h2
              key={index}
              className="pt-4 text-xl font-semibold text-zinc-800 dark:text-zinc-100"
            >
              {lines[0].slice(3)}
            </h2>
          );
        }

        if (lines.every((line) => /^\d+\.\s/.test(line))) {
          return (
            <ol
              key={index}
              className="list-decimal space-y-2 pl-6"
            >
              {lines.map((line, item) => (
                <li key={item}>{inline(line.replace(/^\d+\.\s/, ''))}</li>
              ))}
            </ol>
          );
        }

        return <p key={index}>{inline(lines.join(' '))}</p>;
      })}
    </div>
  );
}

export default Markdown;
