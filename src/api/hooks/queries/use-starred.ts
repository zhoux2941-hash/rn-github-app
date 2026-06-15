import { useQuery } from 'react-query'
import { getStarred } from 'src/api/core/api-service'
import { selectors } from '../selectors'

export const useStarred = (username: string, queryKey = 'starred') =>
  useQuery([queryKey, username], async () => getStarred(username), {
    select: selectors.starred,
  })
