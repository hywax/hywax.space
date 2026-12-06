<template>
  <SwitchLocalePathLink
    class="language-switch"
    :locale="target"
    :lang="target"
    :hreflang="target"
    :aria-label="target === 'ru' ? 'RU, русская версия' : 'EN, English version'"
  >
    {{ target.toUpperCase() }}
  </SwitchLocalePathLink>
</template>

<script setup lang="ts">
  const { locale } = useI18n()
  const target = computed(() => locale.value === 'ru'
    ? 'en'
    : 'ru')
</script>

<style scoped>
  .language-switch {
    display: inline-grid;
    place-items: center;
    min-width: 2.5rem;
    min-height: 2.5rem;
    color: var(--muted);
    font-family: var(--mono);
    font-size: .75rem;
    letter-spacing: .065em;
  }

  .language-switch:hover {
    color: var(--accent);
  }
</style>
