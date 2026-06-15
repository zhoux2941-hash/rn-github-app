import React from 'react'
import { Text } from 'src/components/typographies'
import { UsersList } from 'src/components/users-list'
import { useUsers } from 'src/api/hooks/queries/use-users'
import { useLanguage } from 'src/providers/languages'

export const UsersContainer = () => {
  const { users, fetchNextPage, isSuccess } = useUsers()
  const { translate } = useLanguage()

  const HelpMessage = () => <Text>{translate('discoverText')}</Text>

  return (
    <UsersList
      users={users}
      isSuccess={isSuccess}
      onEndReached={() => fetchNextPage()}
      ListHeaderComponent={HelpMessage}
    />
  )
}
