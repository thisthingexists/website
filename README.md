# ayushtripathi.xyz

The source for my personal portfolio and blog, built with [Astro](https://astro.build). A terminal-style theme with 18 switchable color palettes, fully static with no client-side framework and no analytics.

**[Visit ayushtripathi.xyz](https://ayushtripathi.xyz)**

Learning AI, exploring cybersecurity, and spending way too much time in Linux. I write about Linux, networking, cryptography, and whatever rabbit hole ate my weekend.

This site is built from [astro-palette](https://github.com/joshruggles/astro-palette) by [Josh Ruggles](https://github.com/joshruggles), with customizations on top — a projects page, an about page, and personal content. I downloaded the theme directly rather than forking it, so this credit matters: thank you Josh for the original work.

## Screenshots

![Home page](docs/screenshots/home.png)

![A blog post, with the table of contents generated from its headings](docs/screenshots/post.png)

| Blog index | About |
| --- | --- |
| ![Blog index](docs/screenshots/blog.png) | ![About page](docs/screenshots/about.png) |

| Theme switcher | Search (Ctrl/Cmd+K) |
| --- | --- |
| ![Theme switcher overlay listing the color palettes](docs/screenshots/theme-switcher.png) | ![Search terminal with a query and a matched result](docs/screenshots/search.png) |

## Features

- Home, blog, about, and projects pages, an RSS feed, and a sitemap
- 18 color palettes (Catppuccin, Nord, Dracula, Gruvbox, Tokyo Night, Rosé Pine, Kanagawa, Solarized, and others), defined as plain CSS variables and switchable at runtime
- Client-side search via [Pagefind](https://pagefind.app), opened with Ctrl/Cmd+K, with shell-style history recall on the arrow keys
- Table of contents on posts, generated from level-two headings
- Tag pages generated from post frontmatter
- JetBrains Mono throughout, with code blocks highlighted to match the active palette
- No client-side framework, no analytics

## Getting started

```sh
npm install
npm run dev       # dev server on :4321
npm run build     # astro build + pagefind index
npm run preview   # preview the production build
npm run check     # astro type checking
```

Search queries the Pagefind index in `dist/`, so run `npm run build` once before search will return results in dev.

## Writing posts

Posts are markdown files in `src/content/blog/` with `title`, `description`, `date`, optional `draft`, and `tags` frontmatter. `src/content/blog/` is scanned for the home page and blog index, and tags generate their own pages.

Projects are markdown files in `src/content/projects/` with `title`, `description`, `date`, optional `draft`, `tags`, and optional `url` and `repo` frontmatter. `example-project.md` shows the supported frontmatter.

## Project structure

```
src/
  components/     Layout (nav, search, theme switcher), TypedLede, SkillsMarquee
  content/blog/   posts as markdown
  content/projects/  projects as markdown
  pages/          index (home), blog/, about, projects, 404, rss
public/
  css/style.css   all styling, including palette definitions
  assets/         font, og image
```

## License

[AGPL-3.0-or-later](LICENSE).

Credits:

- Theme: [astro-palette](https://github.com/joshruggles/astro-palette) by [Josh Ruggles](https://github.com/joshruggles) (AGPL-3.0-or-later)
- Base theme: [herdr](https://github.com/ogulcancelik/herdr) website theme by Oğulcan Çelik (AGPL-3.0-or-later)
- Font: [JetBrains Mono](https://www.jetbrains.com/lp/mono/), under the [SIL Open Font License 1.1](https://github.com/JetBrains/JetBrainsMono/blob/master/OFL.txt)
- Search: [Pagefind](https://pagefind.app) (MIT)
