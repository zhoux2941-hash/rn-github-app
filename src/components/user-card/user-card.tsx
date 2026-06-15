import React, { memo } from 'react'
import { useLanguage } from 'src/providers/languages'
import { useVisit } from 'src/providers/recent-visits'
import { Container, Name, Picture, Text, Content } from './styles'

interface IUserCardProps {
  data: {
    picture: string
    username: string
    url: string
  }
}

export const UserCard: React.FC<IUserCardProps> = memo(
  ({ data: { picture, username, url } }) => {
    const { openUser } = useVisit()
    const { translate } = useLanguage()

    return (
      <Container onPress={() => openUser({ picture, username, url })}>
        <Picture source={{ uri: picture }} />
        <Content>
          <Name>
            @{username} • {translate('github')}
          </Name>
          <Text>{url}</Text>
        </Content>
      </Container>
    )
  }
)
