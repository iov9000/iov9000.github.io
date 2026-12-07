# ovinnikov.com

Personal research portfolio built with [Astro](https://astro.build/). The site is statically generated and deployed to GitHub Pages.

## Run locally

Requires Node.js 22 or newer.

```sh
npm install
npm run dev
```

Open `http://localhost:4321`.

The development server uses low-frequency polling so it also works on Linux systems with small inotify quotas. The explicit polling command is equivalent:

```sh
npm run dev:poll
```

## Production build

```sh
npm run check
npm run build
npm run preview
```

`npm run build` writes the site to `dist/` and generates its Pagefind search index.

## CV builds

Build the public CV with XeLaTeX:

```sh
npm run build:cv:default
```

The build writes `static/uploads/resume.pdf`, which the website serves at
`/uploads/resume.pdf`. GitHub Pages compiles this CV from `src/tex/resume.tex`.

Local variants use ignored LaTeX entry points and `cv/Makefile.local` for their
build targets. Keep their PDFs and archived copies in `artifacts/cv/`.

## Content

Astro reads its Markdown content from:

- `content/post/`
- `content/publication/`
- `content/project/`
- `content/event/`
