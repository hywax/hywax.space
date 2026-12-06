<template>
  <section class="index-section">
    <h2>{{ title }}</h2>
    <ul v-if="items.length" class="index-list contribution-list">
      <li v-for="item in items" :key="item.url">
        <ContributedCard :item="item" />
      </li>
    </ul>
    <a v-else class="text-link" :href="social.github" rel="noopener noreferrer" target="_blank">
      GitHub <span aria-hidden="true">↗</span>
    </a>
  </section>
</template>

<script setup lang="ts">
  import type { ContributionsItem } from '~/types'

  defineProps<{ title: string, items: ContributionsItem[] }>()

  const { social } = useAppConfig()
</script>

<style scoped>
  @media (min-width: 720px) {
    .contribution-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 2rem;
    }
  }
</style>
