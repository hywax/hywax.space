<template>
  <div v-if="page">
    <header class="home-intro">
      <p class="page-kicker">
        {{ $t('home.kicker') }}
      </p>
      <h1 class="home-title">
        {{ $t('home.title') }}
      </h1>
      <p class="home-bio">
        {{ $t('home.intro') }}
      </p>
      <div class="home-meta">
        <a :href="social.github" rel="noopener noreferrer" target="_blank">GitHub <span aria-hidden="true">↗</span></a>
        <a :href="social.telegram" rel="noopener noreferrer" target="_blank">Telegram <span aria-hidden="true">↗</span></a>
      </div>
    </header>

    <div class="home-index">
      <section v-if="featured.length" aria-labelledby="selected-work" class="index-section">
        <div class="index-header">
          <h2 id="selected-work">
            {{ $t('home.projects') }}
          </h2>
          <NuxtLink class="text-link" :to="localePath('projects')">
            {{ $t('home.allProjects') }} <span aria-hidden="true">↗</span>
          </NuxtLink>
        </div>
        <ul class="index-list">
          <li v-for="project in featured" :key="project.name">
            <ProjectsCard :project="project" />
          </li>
        </ul>
      </section>

      <section v-if="recentPosts.length" aria-labelledby="recent-posts" class="index-section">
        <div class="index-header">
          <h2 id="recent-posts">
            {{ $t('home.writing') }}
          </h2>
          <NuxtLink class="text-link" :to="localePath('posts')">
            {{ $t('home.allPosts') }} <span aria-hidden="true">↗</span>
          </NuxtLink>
        </div>
        <ul class="index-list">
          <li v-for="post in recentPosts" :key="post.link">
            <PostsCard :post="post" />
          </li>
        </ul>
      </section>

      <section class="index-section home-about" aria-labelledby="about-alex">
        <h2 id="about-alex">
          {{ $t('about.title') }}
        </h2>
        <ContentRenderer :value="page" class="prose home-about-copy" />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { withoutTrailingSlash } from '~~/shared/utils/site'

  const { social } = useAppConfig()
  const { locale } = useI18n()
  const localePath = useLocalePath()
  const { data } = await useLocaleContent()
  const page = computed(() => data.value?.page)
  useDocumentSeo(page)

  const { data: posts } = await usePosts()
  const recentPosts = computed(() => (posts.value || []).slice(0, 3))
  const { data: projects } = await useAsyncData(computed(() => `featured-projects:${locale.value}`), () =>
    queryCollection(locale.value === 'ru'
      ? 'ru'
      : 'en')
      .path(withoutTrailingSlash(localePath('projects')))
      .select('groups')
      .first()
      .then((result) => result?.groups ?? []))
  const featured = computed(() => {
    const all = (projects.value || []).flatMap((group) => group.projects)
    return ['Nuxt Cron', 'Mafl', 'LXC ID Mapper'].flatMap((name) => all.filter((project) => project.name === name))
  })
</script>

<style scoped>
  .home-about-copy {
    margin-inline: 0;
  }
</style>
