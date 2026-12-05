<template>
  <div v-if="page">
    <header class="page-heading prose">
      <p class="page-kicker">
        {{ $t('home.writing') }}
      </p>
      <h1>{{ page.title }}</h1>
      <p>{{ page.description }}</p>
    </header>
    <ContentRenderer v-if="page.body.value.length" :value="page" class="prose" />
    <PostsGrid v-for="[year, items] in years" :key="year" :title="year" :items="items" />
  </div>
</template>

<script setup lang="ts">
  import type { PostsItem } from '~/types'

  const { data } = await useLocaleContent()
  const page = computed(() => data.value?.page)
  useDocumentSeo(page)

  const { data: posts } = await usePosts()
  const years = computed(() => {
    const groups = new Map<number, PostsItem[]>()
    for (const post of posts.value || []) {
      const current = groups.get(post.year) ?? []
      current.push(post)
      groups.set(post.year, current)
    }
    return [...groups].map(([year, items]) => [
      String(year),
      items,
    ] as const)
  })
</script>
