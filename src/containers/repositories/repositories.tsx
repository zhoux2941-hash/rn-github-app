import { UserDTO } from '@api'
import React, { useEffect, useMemo } from 'react'
import { RepositoryCard } from 'src/components/repository-card'
import { Spinner } from 'src/components/spinner'
import { Content } from 'src/components/typographies/typographies'
import { useRepos } from 'src/api/hooks/queries/use-repos'
import { useLanguage } from 'src/providers/languages'
import { useRepoFilter } from 'src/providers/repo-filter'
import { Container, ReposContainer } from './styles'

export const Repositories: React.FC<{ user: UserDTO }> = ({ user }) => {
  const { translate } = useLanguage()
  const { data: repos, isSuccess } = useRepos(user.username)
  const { state, setAvailableLanguages } = useRepoFilter()

  useEffect(() => {
    if (repos) {
      const unique = [...new Set(repos.map(r => r.language))]
      setAvailableLanguages(unique)
    }
  }, [repos])

  const filteredRepos = useMemo(() => {
    if (!repos) return repos
    if (state.selectedLanguage === 'ALL') return repos
    return repos.filter(repo => repo.language === state.selectedLanguage)
  }, [repos, state.selectedLanguage])

  const Repos = () => (
    <>
      {filteredRepos?.map(repo => (
        <RepositoryCard repo={repo} username={user.username} key={repo.name} />
      ))}
    </>
  )

  return (
    <Container>
      <Content title={translate('repos')} text={translate('reposText')} />
      <ReposContainer>{isSuccess ? <Repos /> : <Spinner />}</ReposContainer>
    </Container>
  )
}
