import { useQuery } from 'react-query'
import { getFollowing } from 'src/api/core/api-service'
import { selectors } from '../selectors'

export const useFollowing = (
  username: string,
  queryKey = 'following',
  enabled = true
) =>
  useQuery(
    [queryKey, username],
    async () => getFollowing(username),
    {
      select: selectors.users,
      enabled,
    }
  )
