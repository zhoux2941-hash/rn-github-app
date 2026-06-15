import { useQuery } from 'react-query'
import { getReadme } from 'src/api/core/api-service'
import { selectors } from '../selectors'

export const useReadme = (
  username: string,
  repo: string,
  branch?: string,
  queryKey = 'readme'
) =>
  useQuery(
    [queryKey, username, repo, branch],
    async () => getReadme(username, repo, branch),
    {
      select: selectors.readme,
      enabled: !!branch,
      notifyOnChangeProps: 'tracked',
    }
  )
