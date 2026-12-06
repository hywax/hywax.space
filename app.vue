<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
  import { SITE_URL } from '~~/shared/utils/site'

  const { authorName } = useAppConfig()
  const i18nHead = useLocaleHead({ seo: true })

  useHead(() => ({
    htmlAttrs: i18nHead.value.htmlAttrs,
    link: i18nHead.value.link?.map((link) => link.href === SITE_URL
      ? { ...link, href: `${SITE_URL}/` }
      : link),
    meta: i18nHead.value.meta,
    titleTemplate: (title) => title && title !== authorName
      ? `${title} · ${authorName}`
      : authorName,
  }))
</script>

<style>
  @import '@unocss/reset/tailwind.css';
  @import '@fontsource-variable/inter';
  @import '@fontsource-variable/jetbrains-mono';
  @import '~/assets/style/main.css';
  @import '~/assets/style/prose.css';
</style>
