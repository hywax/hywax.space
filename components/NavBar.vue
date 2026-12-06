<template>
  <header class="site-header site-shell">
    <NuxtLink class="wordmark" :to="localePath('index')" aria-label="Hywax">
      hywax<span aria-hidden="true">.</span>
    </NuxtLink>

    <nav class="site-nav" :aria-label="locale === 'ru' ? 'Навигация по сайту' : 'Main navigation'">
      <NuxtLink :to="localePath('index')" exact-active-class="is-current">
        {{ $t('about.title') }}
      </NuxtLink>
      <NuxtLink :to="localePath('projects')" :class="{ 'is-current': /^projects(?:-|$)/.test(baseName) }">
        {{ $t('projects.title') }}
      </NuxtLink>
      <NuxtLink :to="localePath('posts')" :class="{ 'is-current': /^posts(?:-|$)/.test(baseName) }">
        {{ $t('blog.title') }}
      </NuxtLink>
    </nav>

    <div class="site-tools">
      <LanguageSwitcher />
      <ThemeSwitcher />
    </div>
  </header>
</template>

<script setup lang="ts">
  const { locale } = useI18n()
  const localePath = useLocalePath()
  const route = useRoute()
  const getRouteBaseName = useRouteBaseName()
  const baseName = computed(() => String(getRouteBaseName(route) ?? ''))
</script>

<style scoped>
  .site-header {
    display: grid;
    grid-template-columns: 1fr auto auto;
    align-items: center;
    gap: clamp(1rem, 3vw, 2.25rem);
    min-height: 4.75rem;
    padding-block: .7rem;
    border-bottom: 1px solid var(--line);
  }

  .wordmark {
    width: fit-content;
    color: var(--fg-brighter);
    font-size: 1.5rem;
    font-weight: 720;
    letter-spacing: -.085em;
    line-height: 1;
  }

  .wordmark span {
    color: var(--accent);
  }

  .site-nav {
    display: flex;
    align-items: center;
    gap: clamp(.85rem, 2.5vw, 1.65rem);
    font-size: .9rem;
  }

  .site-nav a {
    padding-block: .5rem;
    color: var(--muted);
    white-space: nowrap;
  }

  .site-nav a:hover,
  .site-nav .is-current {
    color: var(--fg-brighter);
    text-decoration: underline;
    text-decoration-color: var(--accent);
    text-decoration-thickness: 1px;
  }

  .site-tools {
    display: flex;
    align-items: center;
    padding-left: clamp(.45rem, 1.5vw, 1rem);
    border-left: 1px solid var(--line);
  }

  @media (max-width: 540px) {
    .site-header {
      grid-template-columns: 1fr auto;
      gap: .45rem .75rem;
      padding-block: .6rem .45rem;
    }

    .site-nav {
      grid-column: 1 / -1;
      grid-row: 2;
      gap: 1.1rem;
    }

    .site-tools {
      grid-column: 2;
      grid-row: 1;
      border-left: 0;
    }
  }
</style>
