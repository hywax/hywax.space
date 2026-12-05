<template>
  <div class="site-frame">
    <a class="site-skip" href="#site-content">
      {{ locale === 'ru' ? 'Перейти к содержанию' : 'Skip to content' }}
    </a>
    <NavBar />
    <main id="site-content" class="site-shell site-main" tabindex="-1">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
  const { locale } = useI18n()
</script>
