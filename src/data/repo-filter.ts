import { RepositoryDTO } from '@api'
import { readonly } from 'src/helpers/readonly'

/**
 * Sort option identifiers — used as comparator-map keys
 * and translation-array indices (see filtersSortByOptions).
 */
export type RepoSortOption = 'stars' | 'name' | 'updated'

export interface RepoFilter {
  readonly sort: RepoSortOption
  readonly perPage: number
  readonly onlyWithDescription: boolean
}

/**
 * Ordered list — index matches the translation array
 * `filtersSortByOptions` in english.json / spanish.json.
 * [0] = stars, [1] = name, [2] = updated
 */
export const SORT_OPTIONS = readonly([
  'stars',
  'name',
  'updated',
] as const)

export const PER_PAGE_OPTIONS = readonly([10, 20, 50, 100])

export const DEFAULT_FILTER: RepoFilter = readonly({
  sort: 'stars',
  perPage: 10,
  onlyWithDescription: false,
})

/**
 * Comparator map — one per sort option.
 */
export const COMPARATORS: Record<
  RepoSortOption,
  (a: RepositoryDTO, b: RepositoryDTO) => number
> = readonly({
  stars: (a, b) => b.stars - a.stars,
  name: (a, b) => a.name.localeCompare(b.name),
  updated: (a, b) =>
    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
})

/**
 * Apply all filter/sort/slice logic to a list of repos.
 * This is the ONLY place filtering happens — used by the selector.
 */
export const applyRepoFilter = (
  repos: RepositoryDTO[],
  filter: RepoFilter
): RepositoryDTO[] => {
  let result = [...repos]

  if (filter.onlyWithDescription) {
    result = result.filter(r => r.description != null && r.description !== '')
  }

  result.sort(COMPARATORS[filter.sort])

  return result.slice(0, filter.perPage)
}
