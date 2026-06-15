import React from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { Heading } from 'src/components/typographies/typographies'
import { getRepoLanguageDisplay } from 'src/helpers/repo-language'
import { useLanguage } from 'src/providers/languages'
import { useRepoFilter } from 'src/providers/repo-filter'
import { useNavigation } from 'src/hooks/use-navigation'
import {
  Container,
  Section,
  ChipsRow,
  Chip,
  ChipText,
  ApplyButton,
  ApplyButtonText,
} from './styles'

export const FiltersScreen = () => {
  const { translate } = useLanguage()
  const { goBack } = useNavigation()
  const { state, setSelectedLanguage } = useRepoFilter()

  const { selectedLanguage, availableLanguages } = state

  const isActive = (value: typeof selectedLanguage) =>
    selectedLanguage === value

  const handleApply = () => goBack()

  return (
    <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
      <Container>
        <Section>
          <Heading>{translate('filtersLanguage')}</Heading>
          <ChipsRow>
            <Chip
              isActive={isActive('ALL')}
              onPress={() => setSelectedLanguage('ALL')}
            >
              <ChipText isActive={isActive('ALL')}>
                {translate('filtersAllLanguages')}
              </ChipText>
            </Chip>
            {availableLanguages.map(lang => {
              const label = getRepoLanguageDisplay(lang, translate)
              const active = isActive(lang)
              return (
                <Chip
                  key={label}
                  isActive={active}
                  onPress={() => setSelectedLanguage(lang)}
                >
                  <ChipText isActive={active}>{label}</ChipText>
                </Chip>
              )
            })}
          </ChipsRow>
        </Section>

        <ApplyButton onPress={handleApply}>
          <ApplyButtonText>{translate('apply')}</ApplyButtonText>
        </ApplyButton>
      </Container>
    </ScrollView>
  )
}
