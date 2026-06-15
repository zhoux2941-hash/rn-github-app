import React, { useMemo } from 'react'
import { FlatList } from 'react-native-gesture-handler'
import { DeleteSVG } from 'src/components/svg'
import { useLanguage } from 'src/providers/languages'
import { RecentVisit, useRecentVisits } from 'src/providers/recent-visits'
import { RecentVisitCard } from './recent-visit-card'
import { Container, Header, Title, ClearButton } from './styles'

/**
 * Recent Visits
 * @description Discover's "recently visited" block. Reads the shared session
 * source and renders a horizontal strip of users and repositories ordered by
 * the most recent visit. Renders nothing while the source is empty.
 * @author Efraa
 */
export const RecentVisits = () => {
  const { visits, clear } = useRecentVisits()
  const { translate } = useLanguage()

  const renderItem = useMemo(
    () => ({ item }) => <RecentVisitCard visit={item as RecentVisit} />,
    []
  )

  if (!visits.length) return null

  return (
    <Container>
      <Header>
        <Title>{translate('recentlyVisited')}</Title>
        <ClearButton onPress={clear} accessibilityLabel={translate('clear')}>
          <DeleteSVG width="14px" />
        </ClearButton>
      </Header>
      <FlatList
        data={visits}
        horizontal
        renderItem={renderItem}
        keyExtractor={item => (item as RecentVisit).key}
        showsHorizontalScrollIndicator={false}
      />
    </Container>
  )
}
