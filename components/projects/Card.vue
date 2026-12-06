<template>
  <NuxtLink
    :to="isExternal ? project.link : withTrailingSlash(project.link)"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener noreferrer nofollow' : undefined"
    class="index-row index-project-row"
  >
    <span class="project-row-icon" aria-hidden="true">
      <span :class="project.icon || 'i-uil-github-alt'" />
    </span>
    <span>
      <span class="row-title">{{ project.name }}</span>
      <span v-if="project.description" class="row-description">{{ project.description }}</span>
    </span>
    <span class="row-arrow" aria-hidden="true">{{ isExternal ? '↗' : '→' }}</span>
  </NuxtLink>
</template>

<script setup lang="ts">
  import type { ProjectsItem } from '~/types'
  import { withTrailingSlash } from '~~/shared/utils/site'

  const props = defineProps<{ project: ProjectsItem }>()
  const isExternal = computed(() => /^https?:\/\//i.test(props.project.link))
</script>
