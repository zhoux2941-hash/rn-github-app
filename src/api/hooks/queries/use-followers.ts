import { useQuery } from 'react-query'
import { getFollowers } from 'src/api/core/api-service'
import { selectors } from '../selectors'

export const useFollowers = (
  username: string,
  queryKey = 'followers',
  enabled = true
) =>
  useQuery(
    [queryKey, username],
    async () => getFollowers(username),
    {
      select: selectors.users,
      enabled,
    }
  )
