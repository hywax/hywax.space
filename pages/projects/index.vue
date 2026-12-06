<template>
  <div v-if="page">
    <header class="page-heading prose">
      <p class="page-kicker">
        Open source
      </p>
      <h1>{{ page.title }}</h1>
      <p>{{ page.description }}</p>
    </header>
    <ContentRenderer v-if="page.body.value.length" :value="page" class="prose" />
    <ProjectsGrid v-for="group in page.groups" :key="group.title" :title="group.title" :items="group.projects" />
    <ContributedGrid :title="$t('projects.contributions')" :items="contributions || []" />
  </div>
</template>

<script setup lang="ts">
  const { data } = await useLocaleContent()
  const page = computed(() => data.value?.page)
  useDocumentSeo(page)
  const { data: contributions } = await useContributionsList()
</script>
