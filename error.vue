<template>
  <NuxtLayout>
    <div class="prose error-page">
      <p class="page-kicker">
        {{ error.statusCode }}
      </p>
      <h1>{{ heading }}</h1>
      <p>
        <a :href="home" @click.prevent="clearError({ redirect: home })">
          {{ locale === 'ru' ? 'На главную' : 'Back to home' }} <span aria-hidden="true">→</span>
        </a>
      </p>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
  import type { NuxtError } from '#app'

  const props = defineProps<{ error: NuxtError }>()
  const { locale } = useI18n()
  const localePath = useLocalePath()
  const home = computed(() => localePath('index'))
  const heading = computed(() => {
    if (props.error.statusCode === 404) {
      return locale.value === 'ru'
        ? 'Страница не найдена'
        : 'Page not found'
    }
    return locale.value === 'ru'
      ? 'Что-то пошло не так'
      : 'Something went wrong'
  })

  useHead({
    title: heading,
    meta: [
      { name: 'robots', content: 'noindex' },
    ],
  })
</script>
