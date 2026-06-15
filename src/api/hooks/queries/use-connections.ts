import { useInfiniteQuery } from 'react-query'
import { API_PER_PAGE } from '@env'
import { getUserConnections } from 'src/api/core/api-service'
import { IListOfUsers, TConnectionType } from '@api'
import { selectors } from '../selectors'

const DEFAULT_PER_PAGE = Number(API_PER_PAGE)

/**
 * use Connections Hook
 * @description Get a user's followers or following list paged, cache and format the output.
 * Unlike the global users list (which paginates by `since`), these endpoints
 * paginate by `page`, so we keep our own page cursor and stop on the first partial page.
 *
 * @link https://react-query.tanstack.com/guides/infinite-queries
 * @author Efraa
 */
export const useConnections = (
  username: string,
  type: TConnectionType,
  perPage = DEFAULT_PER_PAGE
) => {
  const { data, ...opts } = useInfiniteQuery(
    [type, username],
    async ({ pageParam = 1 }) =>
      getUserConnections(username, type, perPage, pageParam),
    {
      select: selectors.users as any,
      getNextPageParam: (lastPage, allPages) =>
        (lastPage as IListOfUsers).length < perPage
          ? undefined
          : allPages.length + 1,
    }
  )

  /**
   * Connections list
   * @description React-query returns the data under a page key on each iteration,
   * but the UI needs a single list, so we flatten the pages.
   * @author Efraa
   */
  const users: IListOfUsers = data?.pages.flat(Infinity) as any

  return {
    ...opts,
    users,
  }
}
