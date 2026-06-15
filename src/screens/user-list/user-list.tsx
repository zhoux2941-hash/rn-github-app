import { IListOfUsers } from '@api'
import { useRoute } from '@react-navigation/core'
import React, { useMemo } from 'react'
import { Spinner } from 'src/components/spinner'
import { UserCard } from 'src/components/user-card'
import { useFollowers } from 'src/api/hooks/queries/use-followers'
import { useFollowing } from 'src/api/hooks/queries/use-following'
import { useHeader } from 'src/hooks/use-header'
import { useLanguage } from 'src/providers/languages'
import { Container, EmptyContainer, EmptyText } from './styles'

export const UserListScreen = () => {
  const {
    params: { username, listType },
  }: any = useRoute()
  const { translate } = useLanguage()

  const isFollowers = listType === 'followers'
  const title = isFollowers ? translate('followers') : translate('following')

  useHeader(title)

  const { data: followers, isSuccess: followersReady } = useFollowers(
    username,
    'followers',
    isFollowers
  )
  const { data: following, isSuccess: followingReady } = useFollowing(
    username,
    'following',
    !isFollowers
  )

  const list: IListOfUsers = isFollowers ? followers : following
  const isSuccess = isFollowers ? followersReady : followingReady
  const emptyText = isFollowers
    ? translate('followersEmpty')
    : translate('followingEmpty')

  const renderItem = useMemo(
    () => ({ item }) => <UserCard data={item} />,
    [list]
  )

  const EmptyState = () => (
    <EmptyContainer>
      <EmptyText>{emptyText}</EmptyText>
    </EmptyContainer>
  )

  if (!isSuccess) return <Spinner />

  return (
    <Container
      data={list}
      renderItem={renderItem}
      keyExtractor={item => item.username}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={EmptyState}
      bounces={false}
      removeClippedSubviews={true}
    />
  )
}
