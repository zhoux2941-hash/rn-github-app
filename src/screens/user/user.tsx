import { UserDTO } from '@api'
import { useRoute } from '@react-navigation/core'
import React, { useEffect, useLayoutEffect } from 'react'
import { ProfileHeader } from 'src/components/profile-header'
import { ScreenContainer } from 'src/components/screen-container'
import { Spinner } from 'src/components/spinner'
import { Repositories } from 'src/containers/repositories'
import { useUser } from 'src/api/hooks/queries/use-user'
import { useHeader } from 'src/hooks/use-header'
import { useNavigation } from 'src/hooks/use-navigation'
import { useRepoFilter } from 'src/providers/repo-filter'

export const UserScreen = () => {
  const {
    params: { username },
  }: any = useRoute()
  const { goBack } = useNavigation()
  const { currentFilter, resetFilter } = useRepoFilter()

  useLayoutEffect(() => {
    if (!username) goBack()
  }, [])

  useEffect(() => {
    resetFilter()
  }, [username])

  useHeader({ title: username }, currentFilter)

  const { data: user, isSuccess } = useUser(username)

  const User = () => (
    <ScreenContainer>
      <ProfileHeader user={user as UserDTO} />
      <Repositories user={user as UserDTO} />
    </ScreenContainer>
  )

  return isSuccess ? <User /> : <Spinner />
}
