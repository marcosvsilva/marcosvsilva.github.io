# [Marcos Dev](https://mrsilva.dev/)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmarcosvsilva%2Fmarcosvsilva.github.io)

🌟 Welcome to my personal website and developer portfolio! 🚀 Explore my journey through the world of coding, development projects, and a glimpse into my life. 💻🌐

## Getting Started

First, for run the site:

```bash
npm i && npm run dev
```

## Writing a note

Notes live in `src/content/notes/<language>/`, one Markdown file per note with the same file name in every language folder (the file name is the URL slug):

```md
---
title: Progress updates that cost nothing
date: 2026-10-30
summary: One or two sentences shown on the Home and Work pages.
---

Body paragraphs. `## Heading`, numbered lists and [links](/en/work/other-note) are supported.
```

A note with no body is listed without a page of its own; add `link:` to point it to an external URL instead.

## Adding a language

1. Copy `src/app/i18n/en.json` to `src/app/i18n/<code>.json` and translate it.
2. Import it in `src/app/i18n/dictionaries.ts` and add it to `dictionaries`.
3. Add the notes in `src/content/notes/<code>/`.

Routes, the language switch, `<html lang>` and the alternate links for search engines pick it up from that list.

## Stacks

This project uses:

![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Next JS](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![NPM](https://img.shields.io/badge/NPM-%23CB3837.svg?style=for-the-badge&logo=npm&logoColor=white)

## License

We take pride in offering Salt Software, licensed under the [MIT license](https://mit-license.org/). 
