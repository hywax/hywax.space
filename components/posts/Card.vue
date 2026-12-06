<template>
  <NuxtLink :to="localePath(post.link)" class="index-row index-row--post">
    <span>
      <span class="row-title">{{ post.name }}</span>
      <span v-if="post.description" class="row-description">{{ post.description }}</span>
    </span>
    <span class="index-meta">
      {{ post.published }} · {{ $t('blog.meta.reading', [post.readingTime]) }}
    </span>
  </NuxtLink>
</template>

<script setup lang="ts">
  import type { PostsItem } from '~/types'

  defineProps<{ post: PostsItem }>()

  const localePath = useLocalePath()
</script>
