<template>
  <button
    type="button"
    class="theme-switch"
    :aria-label="ariaLabel"
    :title="ariaLabel"
    @click="toggleTheme"
  >
    <svg class="theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3.75" />
      <path d="M12 2.75v2m0 14.5v2m9.25-9.25h-2m-14.5 0h-2m15.79-6.54-1.42 1.42m-10.24 10.24-1.42 1.42m13.08 0-1.42-1.42M6.88 6.88 5.46 5.46" />
    </svg>
    <svg class="theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20.2 14.7A8.8 8.8 0 0 1 9.3 3.8 8.8 8.8 0 1 0 20.2 14.7Z" />
    </svg>
  </button>
</template>

<script setup lang="ts">
  const { t } = useI18n()
  const colorMode = useColorMode()
  const ariaLabel = computed(() => t(`themeSwitcher.${colorMode.value === 'dark'
    ? 'light'
    : 'dark'}ModeSwitch`))

  function toggleTheme() {
    colorMode.preference = colorMode.value === 'dark'
      ? 'light'
      : 'dark'
  }
</script>

<style scoped>
  .theme-switch {
    display: inline-grid;
    place-items: center;
    width: 2.5rem;
    height: 2.5rem;
    color: var(--muted);
  }

  .theme-switch:hover {
    color: var(--accent);
  }

  .theme-switch svg {
    width: 1.125rem;
    height: 1.125rem;
  }

  .theme-sun,
  .dark .theme-moon {
    display: none;
  }

  .dark .theme-sun {
    display: block;
  }
</style>
