import { TConnectionType } from '@api'
import { useRoute } from '@react-navigation/core'
import React, { useLayoutEffect } from 'react'
import { UsersList } from 'src/components/users-list'
import { useConnections } from 'src/api/hooks/queries/use-connections'
import { useHeader } from 'src/hooks/use-header'
import { useNavigation } from 'src/hooks/use-navigation'
import { useLanguage } from 'src/providers/languages'

/**
 * Connections Screen
 * @description Renders a user's followers or following list. The relationship is
 * decided by the `type` route param ('followers' | 'following'), which also drives
 * the endpoint, the header title and the empty-state copy. Reuses the shared
 * UsersList so tapping a card jumps to that user's profile.
 *
 * @author Efraa
 */
export const ConnectionsScreen = () => {
  const {
    params: { username, type },
  }: any = useRoute()
  const { goBack } = useNavigation()
  const { translate } = useLanguage()

  useLayoutEffect(() => {
    if (!username || !type) goBack()
  }, [])

  useHeader({ title: translate(type) })

  const { users, fetchNextPage, isSuccess } = useConnections(
    username,
    type as TConnectionType
  )

  return (
    <UsersList
      users={users}
      isSuccess={isSuccess}
      onEndReached={() => fetchNextPage()}
      emptyText={translate(`${type}Empty` as any)}
    />
  )
}
