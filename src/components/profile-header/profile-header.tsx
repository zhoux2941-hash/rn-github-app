import { TConnectionType, UserDTO } from '@api'
import React from 'react'
import { useNavigation } from 'src/hooks/use-navigation'
import { useLanguage } from 'src/providers/languages'
import { SCREENS } from 'src/providers/navigation/constants'
import {
  Content,
  Counters,
  Picture,
  Counter,
  CounterButton,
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

  const goToConnections = (type: TConnectionType) =>
    navigate(SCREENS.connections, { username, type })

  return (
    <Content>
      <ProfileContent>
        <Picture source={{ uri: picture }} />
        <Counters>
          <CounterButton onPress={() => goToConnections('followers')}>
            <CounterNumber>{followers}</CounterNumber>
            <CounterLabel>{translate('followers')}</CounterLabel>
          </CounterButton>
          <CounterButton onPress={() => goToConnections('following')}>
            <CounterNumber>{following}</CounterNumber>
            <CounterLabel>{translate('following')}</CounterLabel>
          </CounterButton>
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
