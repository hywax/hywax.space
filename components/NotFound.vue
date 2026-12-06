<template>
  <div class="empty-state">
    <slot>{{ locale === 'ru' ? 'Ничего не найдено.' : 'Nothing found.' }}</slot>
  </div>
</template>

<script setup lang="ts">
  const { locale } = useI18n()
</script>

<style scoped>
  .empty-state {
    padding-block: 1.1rem;
    border-block: 1px solid var(--line);
    color: var(--muted);
  }
</style>
