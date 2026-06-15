import React, { memo } from 'react'
import { useNavigation } from 'src/hooks/use-navigation'
import { useLanguage } from 'src/providers/languages'
import { useRecentVisits } from 'src/providers/recent-visits'
import { RecentVisit } from '@api'
import { BookSVG, DeleteSVG } from '../svg'
import {
  SectionWrapper,
  SectionHeader,
  SectionTitle,
  ClearButton,
  ClearText,
  ChipList,
  Chip,
  ChipAvatar,
  ChipIconWrapper,
  ChipText,
} from './styles'

export const RecentVisits: React.FC = memo(() => {
  const { visits, clearVisits } = useRecentVisits()
  const { translate } = useLanguage()
  const { navigate } = useNavigation()

  if (visits.length === 0) return null

  const handlePress = (visit: RecentVisit) => {
    navigate(visit.screen, visit.params)
  }

  return (
    <SectionWrapper>
      <SectionHeader>
        <SectionTitle>{translate('recentVisits')}</SectionTitle>
        <ClearButton onPress={clearVisits}>
          <ClearText>{translate('clearAll')}</ClearText>
          <DeleteSVG width="12px" />
        </ClearButton>
      </SectionHeader>
      <ChipList horizontal showsHorizontalScrollIndicator={false}>
        {visits.map(visit => (
          <Chip key={visit.id} onPress={() => handlePress(visit)}>
            {visit.type === 'user' && visit.imageUri ? (
              <ChipAvatar source={{ uri: visit.imageUri }} />
            ) : (
              <ChipIconWrapper>
                <BookSVG width="14px" height="16px" />
              </ChipIconWrapper>
            )}
            <ChipText numberOfLines={1}>{visit.title}</ChipText>
          </Chip>
        ))}
      </ChipList>
    </SectionWrapper>
  )
})
