<template>
  <section v-if="items?.length" class="index-section">
    <h2>{{ title }}</h2>
    <ul class="index-list">
      <li v-for="item in items" :key="item.link">
        <PostsCard :post="item" />
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
  import type { PostsItem } from '~/types'

  defineProps<{ title: string, items?: PostsItem[] }>()
</script>
