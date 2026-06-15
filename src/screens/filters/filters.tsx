import { useRoute } from '@react-navigation/core'
import React, { useLayoutEffect, useState } from 'react'
import { Switch } from 'react-native'
import {
  PER_PAGE_OPTIONS,
  REPO_SORT_OPTIONS,
  RepoSortBy,
} from 'src/api/core/repo-filters'
import { Heading, Text } from 'src/components/typographies'
import { useNavigation } from 'src/hooks/use-navigation'
import { useLanguage } from 'src/providers/languages'
import { TDefaultLangKey } from 'src/providers/languages/translations'
import { useRepoFilters } from 'src/providers/repo-filters'
import {
  ApplyButton,
  ApplyText,
  Container,
  Option,
  Options,
  OptionText,
  Section,
  SectionTitle,
  SwitchLabel,
  SwitchRow,
} from './styles'

/**
 * Sort labels
 * @description Ties each sort value to its copy so the panel and the query
 * always describe the same thing.
 */
const SORT_LABELS: Record<RepoSortBy, TDefaultLangKey> = {
  [RepoSortBy.Stars]: 'filtersSortStars',
  [RepoSortBy.Name]: 'filtersSortName',
  [RepoSortBy.Updated]: 'filtersSortUpdated',
}

export const FiltersScreen = () => {
  const { params }: any = useRoute()
  const username: string | undefined = params?.username
  const { translate } = useLanguage()
  const { goBack } = useNavigation()
  const { getFilters, setFilters } = useRepoFilters()

  const [draft, setDraft] = useState(() => getFilters(username ?? ''))

  useLayoutEffect(() => {
    if (!username) goBack()
  }, [])

  const apply = () => {
    if (username) setFilters(username, draft)
    goBack()
  }

  return (
    <Container>
      <Heading>{translate('filtersTitle')}</Heading>
      <Text>{translate('filtersText')}</Text>

      <Section>
        <SectionTitle>{translate('filtersSortBy')}</SectionTitle>
        <Options>
          {REPO_SORT_OPTIONS.map(option => {
            const selected = draft.sortBy === option
            return (
              <Option
                key={option}
                selected={selected}
                onPress={() => setDraft(prev => ({ ...prev, sortBy: option }))}
              >
                <OptionText selected={selected}>
                  {translate(SORT_LABELS[option])}
                </OptionText>
              </Option>
            )
          })}
        </Options>
      </Section>

      <Section>
        <SectionTitle>{translate('filtersPerPage')}</SectionTitle>
        <Options>
          {PER_PAGE_OPTIONS.map(option => {
            const selected = draft.perPage === option
            return (
              <Option
                key={option}
                selected={selected}
                onPress={() => setDraft(prev => ({ ...prev, perPage: option }))}
              >
                <OptionText selected={selected}>{option}</OptionText>
              </Option>
            )
          })}
        </Options>
      </Section>

      <SwitchRow>
        <SwitchLabel>{translate('filtersOnlyWithDescription')}</SwitchLabel>
        <Switch
          value={draft.onlyWithDescription}
          onValueChange={value =>
            setDraft(prev => ({ ...prev, onlyWithDescription: value }))
          }
        />
      </SwitchRow>

      <ApplyButton onPress={apply}>
        <ApplyText>{translate('apply')}</ApplyText>
      </ApplyButton>
    </Container>
  )
}
