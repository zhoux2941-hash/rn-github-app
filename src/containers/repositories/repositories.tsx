import { RepositoryDTO, UserDTO } from '@api'
import React, { useState } from 'react'
import { RepositoryCard } from 'src/components/repository-card'
import { Spinner } from 'src/components/spinner'
import { Content } from 'src/components/typographies/typographies'
import { useRepos } from 'src/api/hooks/queries/use-repos'
import { useStarredRepos } from 'src/api/hooks/queries/use-starred-repos'
import { useLanguage } from 'src/providers/languages'
import {
  Container,
  ReposContainer,
  TabBar,
  Tab,
  TabLabel,
} from './styles'

type TabKey = 'own' | 'starred'

export const Repositories: React.FC<{ user: UserDTO }> = ({ user }) => {
  const { translate } = useLanguage()
  const [activeTab, setActiveTab] = useState<TabKey>('own')

  // Both hooks run unconditionally so both datasets are fetched
  // and cached independently — switching tabs never triggers a
  // cold-start loading spinner.
  const ownQuery = useRepos(user.username)
  const starredQuery = useStarredRepos(user.username)

  const activeQuery = activeTab === 'own' ? ownQuery : starredQuery

  const description =
    activeTab === 'own'
      ? translate('reposText')
      : translate('starredReposText')

  const Repos = () => (
    <>
      {activeQuery.data?.map((repo: RepositoryDTO) => (
        <RepositoryCard repo={repo} username={user.username} key={repo.name} />
      ))}
    </>
  )

  return (
    <Container>
      <Content title={translate('repos')} text={description} />
      <TabBar>
        <Tab
          isActive={activeTab === 'own'}
          onPress={() => setActiveTab('own')}
        >
          <TabLabel isActive={activeTab === 'own'}>
            {translate('ownRepos')}
          </TabLabel>
        </Tab>
        <Tab
          isActive={activeTab === 'starred'}
          onPress={() => setActiveTab('starred')}
        >
          <TabLabel isActive={activeTab === 'starred'}>
            {translate('starredRepos')}
          </TabLabel>
        </Tab>
      </TabBar>
      <ReposContainer>
        {activeQuery.isSuccess ? <Repos /> : <Spinner />}
      </ReposContainer>
    </Container>
  )
}
