import { SITE_URL } from './shared/utils/site'

export default defineNuxtConfig({
  srcDir: '.',
  compatibilityDate: '2026-12-05',
  devtools: {
    enabled: false,
  },
  runtimeConfig: {
    host: {
      url: SITE_URL,
    },
    github: {
      token: '',
    },
  },
  modules: [
    '@nuxt/content',
    '@nuxtjs/i18n',
    '@nuxtjs/color-mode',
    '@vueuse/nuxt',
    '@unocss/nuxt',
    '@nuxtjs/robots',
  ],
  app: {
    head: {
      link: [
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/apple-touch-icon.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          href: '/favicon-32x32.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '16x16',
          href: '/favicon-16x16.png',
        },
        {
          rel: 'icon',
          href: '/favicon.ico',
        },
        {
          rel: 'mask-icon',
          href: '/safari-pinned-tab.svg',
        },
        {
          rel: 'manifest',
          href: '/site.webmanifest',
        },
      ],
    },
  },
  colorMode: {
    classSuffix: '',
  },
  content: {
    experimental: { nativeSqlite: true },
    database: { type: 'sqlite', filename: '.data/content/contents.sqlite' },
  },
  hooks: {
    'content:file:afterParse': function ({ file, content }) {
      if (content.publishedAt && typeof file.body === 'string') {
        const words = file.body.replace(/^---[\s\S]*?---\s*/, '').match(/[\p{L}\p{N}]+/gu)
        content.readingMinutes = Math.max(1, Math.ceil((words?.length ?? 0) / 200))
      }
    },
  },
  i18n: {
    langDir: 'locales',
    baseUrl: SITE_URL,
    trailingSlash: true,
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    // Each locale has its own prerendered URL. Do not re-locale static HTML on hydration.
    detectBrowserLanguage: false,
    locales: [
      {
        code: 'en',
        language: 'en-US',
        name: 'English',
        file: 'en-US.json',
      },
      {
        code: 'ru',
        language: 'ru-RU',
        name: 'Русский',
        file: 'ru-RU.json',
      },
    ],
  },
  site: { url: SITE_URL },
  robots: { sitemap: `${SITE_URL}/sitemap.xml` },
  nitro: {
    prerender: {
      routes: [
        '/sitemap.xml',
        '/robots.txt',
        '/contributions',
        '/ru/',
      ],
      failOnError: true,
    },
  },
})
