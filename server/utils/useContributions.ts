import type { ContributionsItem } from '~/types'
import { contributionsFallback } from './contributions-fallback'

interface GraphQLResponse {
  data: {
    viewer: {
      repositoriesContributedTo: {
        nodes: {
          nameWithOwner: string
          url: string
          stargazers: {
            totalCount: number
          }
          isPrivate: boolean
          isFork: boolean
        }[]
        pageInfo: {
          hasNextPage: boolean
          endCursor: string
        }
      }
    }
  }
}

const queryContributions = `{
  viewer {
    repositoriesContributedTo(
      first: 100
      contributionTypes: [COMMIT, PULL_REQUEST, REPOSITORY]
      orderBy: {field: STARGAZERS, direction: DESC}
    ) {
      nodes {
        nameWithOwner
        url
        stargazers {
          totalCount
        }
        isPrivate
        isFork
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
}`

export async function useContributions(): Promise<ContributionsItem[]> {
  const config = useRuntimeConfig()

  if (!config.github.token) {
    return contributionsFallback
  }

  try {
    const response = await $fetch<GraphQLResponse>('https://api.github.com/graphql', {
      method: 'POST',
      timeout: 5000,
      headers: {
        'Authorization': `Bearer ${config.github.token}`,
        'Content-Type': 'application/json',
      },
      body: {
        query: queryContributions,
      },
      parseResponse: (json) => JSON.parse(json),
    })

    return response.data.viewer.repositoriesContributedTo.nodes
      .filter((repository) => !repository.isPrivate && !repository.isFork)
      .map<ContributionsItem>((repository) => ({
        name: repository.nameWithOwner,
        url: repository.url,
        star: repository.stargazers.totalCount,
      }))
  } catch {
    return contributionsFallback
  }
}
