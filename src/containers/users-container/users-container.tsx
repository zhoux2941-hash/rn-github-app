import { IUserFromList } from '@api'
import React, { useMemo } from 'react'
import { View } from 'react-native'
import { Spinner } from 'src/components/spinner'
import { Text } from 'src/components/typographies'
import { RecentVisits } from 'src/components/recent-visits'
import { UserCard } from 'src/components/user-card'
import { useUsers } from 'src/api/hooks/queries/use-users'
import { useLanguage } from 'src/providers/languages'
import { Container } from './styles'

export const UsersContainer = () => {
  const { users, fetchNextPage, isSuccess } = useUsers()
  const { translate } = useLanguage()

  const ListHeader = () => (
    <View>
      <RecentVisits />
      <Text>{translate('discoverText')}</Text>
    </View>
  )

  const renderItem = useMemo(
    () => ({ item }) => <UserCard data={item as IUserFromList} />,
    [users]
  )

  return isSuccess ? (
    <Container
      data={users}
      renderItem={renderItem}
      keyExtractor={item => (item as IUserFromList).username}
      onEndReached={() => fetchNextPage()}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={ListHeader}
      bounces={false}
      removeClippedSubviews={true}
    />
  ) : (
    <Spinner />
  )
}
