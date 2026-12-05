import type { ContributionsItem } from '~/types'

export default defineCachedEventHandler(async (): Promise<ContributionsItem[]> => {
  return await useContributions()
}, { maxAge: 60 })
