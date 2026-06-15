import { useQuery } from 'react-query'
import { getBranches } from 'src/api/core/api-service'
import { selectors } from '../selectors'

export const useBranches = (
  username: string,
  repo: string,
  queryKey = 'branches'
) =>
  useQuery(
    [queryKey, username, repo],
    async () => getBranches(username, repo),
    {
      select: selectors.branches,
      notifyOnChangeProps: 'tracked',
    }
  )
