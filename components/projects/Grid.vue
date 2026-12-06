<template>
  <section class="index-section">
    <h2>{{ title }}</h2>
    <ul class="index-list">
      <li v-for="item in items" :key="item.link">
        <ProjectsCard :project="item" />
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
  import type { ProjectsItem } from '~/types'

  defineProps<{ title: string, items: ProjectsItem[] }>()
</script>
