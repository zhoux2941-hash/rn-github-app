import { useQuery } from 'react-query'
import { getStarredRepos } from 'src/api/core/api-service'
import { selectors } from '../selectors'

export const useStarredRepos = (username: string) =>
  useQuery(['starredRepos', username], () => getStarredRepos(username), {
    select: selectors.repos,
  })
