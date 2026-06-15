import { UserDTO } from '@api'
import React, { useMemo, useState } from 'react'
import { RepositoryCard } from 'src/components/repository-card'
import { Spinner } from 'src/components/spinner'
import { Content } from 'src/components/typographies/typographies'
import { useRepos } from 'src/api/hooks/queries/use-repos'
import { useLanguage } from 'src/providers/languages'
import {
  availableLanguages,
  filterReposByLanguage,
  languageLabel,
  LanguageFilter,
} from 'src/helpers/repo-language'
import { Container, ReposContainer, Filters, Chip, ChipText } from './styles'

export const Repositories: React.FC<{ user: UserDTO }> = ({ user }) => {
  const { translate } = useLanguage()
  const { data: repos, isSuccess } = useRepos(user.username)

  const [selected, setSelected] = useState<LanguageFilter>(undefined)

  const languages = useMemo(() => availableLanguages(repos ?? []), [repos])
  const visible = useMemo(() => filterReposByLanguage(repos ?? [], selected), [
    repos,
    selected,
  ])

  const LanguageFilters = () => (
    <Filters>
      <Chip
        $active={selected === undefined}
        onPress={() => setSelected(undefined)}
      >
        <ChipText $active={selected === undefined}>
          {translate('reposAllLanguages')}
        </ChipText>
      </Chip>
      {languages.map(language => (
        <Chip
          key={language ?? '__no_language__'}
          $active={selected === language}
          onPress={() => setSelected(language)}
        >
          <ChipText $active={selected === language}>
            {languageLabel(language, translate('reposNoLanguage'))}
          </ChipText>
        </Chip>
      ))}
    </Filters>
  )

  const Repos = () => (
    <>
      {visible.map(repo => (
        <RepositoryCard repo={repo} username={user.username} key={repo.name} />
      ))}
    </>
  )

  return (
    <Container>
      <Content title={translate('repos')} text={translate('reposText')} />
      <ReposContainer>
        {isSuccess ? (
          <>
            <LanguageFilters />
            <Repos />
          </>
        ) : (
          <Spinner />
        )}
      </ReposContainer>
    </Container>
  )
}
