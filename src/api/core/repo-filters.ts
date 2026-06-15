import { RepositoryDTO } from '@api'
import { API_PER_PAGE } from '@env'

/**
 * Repository Sort
 * @description The single source of truth for how a user's repository list
 * can be sorted. Every layer (query params, list rendering and copy) speaks
 * these same values so the semantics never drift.
 */
export enum RepoSortBy {
  Stars = 'stars',
  Name = 'name',
  Updated = 'updated',
}

/**
 * Repository Filters
 * @description Shape applied to the repositories query of a single user.
 */
export interface RepoFilters {
  sortBy: RepoSortBy
  perPage: number
  onlyWithDescription: boolean
}

const DEFAULT_PER_PAGE = Number(API_PER_PAGE)

export const PER_PAGE_OPTIONS = [8, 16, 30, 50]

export const REPO_SORT_OPTIONS = [
  RepoSortBy.Stars,
  RepoSortBy.Name,
  RepoSortBy.Updated,
]

export const DEFAULT_REPO_FILTERS: RepoFilters = {
  sortBy: RepoSortBy.Name,
  perPage: DEFAULT_PER_PAGE,
  onlyWithDescription: false,
}

type ReposParams = {
  per_page: number
  sort?: string
  direction?: string
}

type ServerSortParams = { sort: string; direction: string }

/**
 * Server sortable values
 * @description GitHub's user repositories endpoint can only sort by these.
 * `stars` is not supported there, so it is resolved on the client instead.
 * @link https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user
 */
const SORT_PARAMS: Partial<Record<RepoSortBy, ServerSortParams>> = {
  [RepoSortBy.Name]: { sort: 'full_name', direction: 'asc' },
  [RepoSortBy.Updated]: { sort: 'updated', direction: 'desc' },
}

/**
 * To Repos Params
 * @description Translate filters into the query params the API understands.
 */
export const toReposParams = (filters: RepoFilters): ReposParams => ({
  per_page: filters.perPage,
  ...SORT_PARAMS[filters.sortBy],
})

/**
 * Apply Repo Filters
 * @description Resolve the parts the API cannot do on its own: filtering by
 * description and sorting by stars. Returns a new list, never mutating input.
 */
export const applyRepoFilters = (filters: RepoFilters) => (
  repos: RepositoryDTO[]
): RepositoryDTO[] => {
  const filtered = filters.onlyWithDescription
    ? repos.filter(repo => Boolean(repo.description))
    : repos

  if (filters.sortBy === RepoSortBy.Stars)
    return [...filtered].sort((a, b) => b.stars - a.stars)

  return filtered
}
