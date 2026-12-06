<template>
  <footer class="site-footer site-shell">
    <i18n-t keypath="site.license" tag="p">
      <template #code>
        <a :href="licences.code" rel="noopener noreferrer" target="_blank">MIT</a>
      </template>
      <template #content>
        <a :href="licences.content" rel="noopener noreferrer" target="_blank">CC BY-NC-SA 4.0</a>
      </template>
    </i18n-t>

    <div class="footer-links">
      <a :href="social.github" rel="noopener noreferrer" target="_blank">GitHub <span aria-hidden="true">↗</span></a>
      <a :href="social.telegram" rel="noopener noreferrer" target="_blank">Telegram <span aria-hidden="true">↗</span></a>
    </div>
  </footer>
</template>

<script setup lang="ts">
  const { licences, social } = useAppConfig()
</script>

<style scoped>
  .site-footer {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: .6rem 1.5rem;
    padding-block: 1.4rem 1.8rem;
    border-top: 1px solid var(--line);
    color: var(--muted);
    font-size: .79rem;
  }

  .site-footer a:hover {
    color: var(--accent);
  }

  .site-footer p a {
    text-decoration: underline;
    text-decoration-color: var(--line);
  }

  .footer-links {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .footer-links span {
    font-family: var(--mono);
  }
</style>
