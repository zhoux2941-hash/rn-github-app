import { UserDTO } from '@api'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import { useNavigation } from 'src/hooks/use-navigation'
import { SCREENS } from 'src/providers/navigation/constants'
import { useLanguage } from 'src/providers/languages'
import {
  Content,
  Counters,
  Picture,
  Counter,
  CounterLabel,
  CounterNumber,
  ProfileInfo,
  ProfileContent,
  Username,
  Bio,
  Name,
} from './styles'

export const ProfileHeader: React.FC<{ user: UserDTO }> = ({
  user: { picture, followers, following, repos, name, bio, username },
}) => {
  const { translate } = useLanguage()
  const { navigate } = useNavigation()

  const goToFollowers = () =>
    navigate(SCREENS.userList, { username, listType: 'followers' })

  const goToFollowing = () =>
    navigate(SCREENS.userList, { username, listType: 'following' })

  return (
    <Content>
      <ProfileContent>
        <Picture source={{ uri: picture }} />
        <Counters>
          <TouchableOpacity onPress={goToFollowers}>
            <Counter>
              <CounterNumber>{followers}</CounterNumber>
              <CounterLabel>{translate('followers')}</CounterLabel>
            </Counter>
          </TouchableOpacity>
          <TouchableOpacity onPress={goToFollowing}>
            <Counter>
              <CounterNumber>{following}</CounterNumber>
              <CounterLabel>{translate('following')}</CounterLabel>
            </Counter>
          </TouchableOpacity>
          <Counter>
            <CounterNumber>{repos}</CounterNumber>
            <CounterLabel>{translate('repos')}</CounterLabel>
          </Counter>
        </Counters>
      </ProfileContent>
      <ProfileInfo>
        <Name>{name}</Name>
        <Username>@{username}</Username>
        <Bio>{bio}</Bio>
      </ProfileInfo>
    </Content>
  )
}
