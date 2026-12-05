import type { PostsItem } from '~/types'
import { withTrailingSlash } from '~~/shared/utils/site'

export function usePosts() {
  const { locale } = useI18n()
  return useAsyncData(computed(() => `posts:${locale.value}`), async (): Promise<PostsItem[]> => {
    const list = await queryCollection(locale.value === 'ru'
      ? 'ru'
      : 'en')
      .where('publishedAt', 'IS NOT NULL')
      .where('publishedAt', '<>', '')
      .order('publishedAt', 'DESC')
      .select('title', 'description', 'path', 'readingMinutes', 'publishedAt')
      .all()

    return list.flatMap((item) => item.publishedAt
      ? [
          {
            name: item.title,
            description: item.description,
            link: withTrailingSlash(item.path),
            readingTime: String(item.readingMinutes || 1),
            published: formatDate(item.publishedAt, locale.value),
            date: item.publishedAt,
            year: Number(item.publishedAt.slice(0, 4)),
          },
        ]
      : [])
  })
}
