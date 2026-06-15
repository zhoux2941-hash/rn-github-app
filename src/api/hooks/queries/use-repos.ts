import { useQuery } from 'react-query'
import { getRepos } from 'src/api/core/api-service'
import { RepoFilter } from 'src/data/repo-filter'
import { selectors } from '../selectors'

export const useRepos = (username: string, filter: RepoFilter) =>
  useQuery(
    ['repos', username],
    async () => getRepos(username),
    {
      select: repos => selectors.repos(repos, filter),
    }
  )
