**[hywax.space](https://hywax.space)**

My bilingual personal site, built with Nuxt and Nuxt Content. GitHub Pages serves the static output.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint:es
pnpm test:type
pnpm generate
pnpm test:static
```

Set `NUXT_GITHUB_TOKEN` to refresh the public contributions list during generation.
Without it, the site uses the previous public snapshot. The calendar subscriptions in
`public/ics/` are served unchanged.

<br>

<samp>code is licensed under <a href='./LICENSE'>MIT</a>,<br> words and images are licensed under <a href='./CC-BY-NC-SA-4.0'>CC BY-NC-SA 4.0</a></samp>.
