import type { ContributionsItem } from '~/types'

export function useContributionsList() {
  return useFetch<ContributionsItem[]>('/contributions', {
    default: () => [],
  })
}
