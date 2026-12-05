import { withoutTrailingSlash } from '~~/shared/utils/site'

export function useLocaleContent() {
  const { locale } = useI18n()
  const route = useRoute()
  const collection = computed(() => locale.value === 'ru'
    ? 'ru'
    : 'en')
  const path = computed(() => withoutTrailingSlash(route.path))

  return useAsyncData(
    computed(() => `document:${collection.value}:${path.value}`),
    async () => ({ page: await queryCollection(collection.value).path(path.value).first() }),
  )
}

export function useDocumentSeo(page: ComputedRef<{ title: string, description?: string } | null | undefined>) {
  useSeoMeta({
    title: () => page.value?.title,
    description: () => page.value?.description,
    ogTitle: () => page.value?.title,
    ogDescription: () => page.value?.description,
  })
}
