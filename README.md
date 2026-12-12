# [David’s blog](https://b-x-y.com/)

![A pixel robot says hello in braille above a city at dusk.](public/skyline.svg)

I’m [David (B-X-Y)](https://github.com/B-X-Y). This is the source for my blog and project pages. The site uses [AstroPaper](https://github.com/satnaing/astro-paper), Astro, Tailwind CSS and Pagefind.

## Run locally

Use Node.js 22.12 or newer. From the repository root, run `npm ci` and `npm run dev`. The development server prints the local URL.

Run `npm run build` to type-check the site, generate the static pages, RSS feed and share images, and index the posts for search. Use `npm run preview` to check the result. The search index updates on each build.

## Update the site

- **Posts** go in [src/content/blog/](src/content/blog/). Each Markdown or MDX file gets a URL under `/posts/`. The original theme examples in `src/content/posts/` are kept outside the published collection.
- **Post metadata** includes `title`, `pubDatetime` and `description`. Add `tags` and a local `thumbnail` as in [the Unlost post](src/content/blog/unlost-backup-check.md). Set `draft: true` to keep a post unpublished.
- **Homepage and projects** live in [index.astro](src/pages/index.astro) and [Projects.astro](src/components/Projects.astro). Edit [about.md](src/content/pages/about.md) for the longer bio.
- **Site settings** live in [astro-paper.config.ts](astro-paper.config.ts). The skyline comes from [my GitHub profile](https://github.com/B-X-Y/B-X-Y), and the project icons come from [Unlost](https://github.com/B-X-Y/unlost) and [NeuroMatrix3D](https://github.com/B-X-Y/NeuroMatrix3D).

The [GitHub Pages workflow](.github/workflows/deploy.yml) builds and deploys pushes to `main`.

## Credits

Based on [AstroPaper](https://github.com/satnaing/astro-paper) by [Sat Naing](https://satnaing.dev) and contributors. See the [MIT license](LICENSE).
