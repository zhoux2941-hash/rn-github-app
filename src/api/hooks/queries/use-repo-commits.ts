import { useQuery } from 'react-query'
import { getCommits } from 'src/api/core/api-service'
import { selectors } from '../selectors'

export const useCommits = (
  username: string,
  repo: string,
  branch?: string,
  queryKey = 'commits'
) =>
  useQuery(
    [queryKey, username, repo, branch],
    async () => getCommits(username, repo, branch),
    {
      select: selectors.commits,
      enabled: !!branch,
      notifyOnChangeProps: 'tracked',
    }
  )
