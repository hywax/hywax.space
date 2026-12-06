<template>
  <a
    :href="item.url"
    class="index-row"
    target="_blank"
    rel="noopener noreferrer nofollow"
  >
    <span class="row-title">{{ item.name }}</span>
    <span class="index-meta"><span aria-hidden="true">☆</span> {{ item.star.toLocaleString(locale) }} <span class="sr-only">{{ locale === 'ru' ? 'звёзд' : 'stars' }}</span></span>
  </a>
</template>

<script setup lang="ts">
  import type { ContributionsItem } from '~/types'

  defineProps<{ item: ContributionsItem }>()

  const { locale } = useI18n()
</script>
