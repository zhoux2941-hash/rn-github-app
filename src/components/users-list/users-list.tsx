import { IUserFromList, IListOfUsers } from '@api'
import React, { useMemo } from 'react'
import { Spinner } from 'src/components/spinner'
import { UserCard } from 'src/components/user-card'
import { Container, Empty, EmptyText } from './styles'

interface IUsersListProps {
  users: IListOfUsers
  isSuccess: boolean
  onEndReached?: () => void
  ListHeaderComponent?: React.ComponentType<any> | React.ReactElement | null
  emptyText?: string
}

/**
 * Users List
 * @description Presentational list of user cards shared by the discover screen
 * and the followers/following screens. Shows a spinner while loading and a
 * centered empty message (when `emptyText` is provided) once a successful query
 * returns no results.
 *
 * @author Efraa
 */
export const UsersList: React.FC<IUsersListProps> = ({
  users,
  isSuccess,
  onEndReached,
  ListHeaderComponent,
  emptyText,
}) => {
  const renderItem = useMemo(
    () => ({ item }) => <UserCard data={item as IUserFromList} />,
    [users]
  )

  return isSuccess ? (
    <Container
      data={users}
      renderItem={renderItem}
      keyExtractor={item => (item as IUserFromList).username}
      onEndReached={onEndReached}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={
        emptyText ? (
          <Empty>
            <EmptyText>{emptyText}</EmptyText>
          </Empty>
        ) : undefined
      }
      bounces={false}
      removeClippedSubviews={true}
    />
  ) : (
    <Spinner />
  )
}
