import { useQuery } from 'react-query'
import { getRepos } from 'src/api/core/api-service'
import {
  DEFAULT_REPO_FILTERS,
  RepoFilters,
  toReposParams,
} from 'src/api/core/repo-filters'
import { selectors } from '../selectors'

export const useRepos = (
  username: string,
  filters: RepoFilters = DEFAULT_REPO_FILTERS,
  queryKey = 'repos'
) =>
  useQuery(
    [queryKey, username, toReposParams(filters)],
    async () => getRepos(username, filters),
    {
      select: selectors.repos(filters),
    }
  )
