import React, { useState } from 'react'
import { useRoute } from '@react-navigation/core'
import { useLanguage } from 'src/providers/languages'
import { useNavigation } from 'src/hooks/use-navigation'
import { useRepoFilter } from 'src/providers/repo-filter'
import {
  RepoFilter,
  RepoSortOption,
  SORT_OPTIONS,
  PER_PAGE_OPTIONS,
  DEFAULT_FILTER,
} from 'src/data/repo-filter'
import { Heading, Text } from 'src/components/typographies'
import {
  Container,
  Section,
  OptionRow,
  OptionButton,
  OptionButtonText,
  ToggleRow,
  Toggle,
  ToggleKnob,
  ApplyButton,
  ApplyButtonText,
} from './styles'

export const FiltersScreen = () => {
  const { translate } = useLanguage()
  const { goBack } = useNavigation()
  const { applyFilter } = useRepoFilter()

  const { params }: any = useRoute()
  const initial: RepoFilter = params?.filter ?? DEFAULT_FILTER

  const [sort, setSort] = useState<RepoSortOption>(initial.sort)
  const [perPage, setPerPage] = useState<number>(initial.perPage)
  const [onlyWithDescription, setOnlyWithDescription] = useState<boolean>(
    initial.onlyWithDescription
  )

  const sortLabels = translate('filtersSortByOptions') as unknown as string[]

  const handleApply = () => {
    applyFilter({ sort, perPage, onlyWithDescription })
    goBack()
  }

  return (
    <Container>
      <Section>
        <Heading>{translate('filtersSortBy')}</Heading>
        <OptionRow>
          {SORT_OPTIONS.map((option, index) => (
            <OptionButton
              key={option}
              active={sort === option}
              onPress={() => setSort(option)}
            >
              <OptionButtonText active={sort === option}>
                {sortLabels[index]}
              </OptionButtonText>
            </OptionButton>
          ))}
        </OptionRow>
      </Section>

      <Section>
        <Heading>{translate('filtersPerPage')}</Heading>
        <OptionRow>
          {PER_PAGE_OPTIONS.map(option => (
            <OptionButton
              key={option}
              active={perPage === option}
              onPress={() => setPerPage(option)}
            >
              <OptionButtonText active={perPage === option}>
                {String(option)}
              </OptionButtonText>
            </OptionButton>
          ))}
        </OptionRow>
      </Section>

      <Section>
        <ToggleRow>
          <Text>{translate('filtersOnlyWithDescription')}</Text>
          <Toggle
            active={onlyWithDescription}
            onPress={() => setOnlyWithDescription(prev => !prev)}
          >
            <ToggleKnob active={onlyWithDescription} />
          </Toggle>
        </ToggleRow>
      </Section>

      <ApplyButton onPress={handleApply}>
        <ApplyButtonText>{translate('apply')}</ApplyButtonText>
      </ApplyButton>
    </Container>
  )
}
