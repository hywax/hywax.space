<template>
  <article v-if="page" class="prose">
    <NuxtLink :to="localePath('posts')" class="text-link article-back">
      <span aria-hidden="true">←</span> {{ $t('blog.title') }}
    </NuxtLink>
    <h1>{{ page.title }}</h1>
    <p v-if="page.publishedAt" class="index-meta">
      <time :datetime="page.publishedAt">{{ date }}</time>
      <span aria-hidden="true"> · </span>
      {{ $t('blog.meta.reading', [page.readingMinutes || 1]) }}
    </p>
    <ContentRenderer :value="page" />
  </article>
</template>

<script setup lang="ts">
  const { locale } = useI18n()
  const localePath = useLocalePath()
  const { data } = await useLocaleContent()
  const page = computed(() => data.value?.page)
  if (!page.value) {
    throw createError({ statusCode: 404, statusMessage: 'Page not found' })
  }

  useDocumentSeo(page)
  const date = computed(() => page.value?.publishedAt
    ? new Intl.DateTimeFormat(locale.value, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(page.value.publishedAt))
    : '')
</script>
