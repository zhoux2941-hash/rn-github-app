import React, { useLayoutEffect } from 'react'
import { ActivityIndicator } from 'react-native'
import { useRoute } from '@react-navigation/core'
import { RepositoryDTO } from '@api'
import { useNavigation } from 'src/hooks/use-navigation'
import { useCommits } from 'src/api/hooks/queries/use-repo-commits'
import { useReadme } from 'src/api/hooks/queries/use-repo-readme'
import { BranchProvider, useBranch } from 'src/providers/repository-branch'
import { BranchSwitcher } from 'src/components/branch-switcher'
import { CommitCard } from 'src/components/commit-card'
import { ScreenContainer } from 'src/components/screen-container'
import {
  Content,
  Heading,
  Text,
} from 'src/components/typographies/typographies'
import { useLanguage } from 'src/providers/languages'
import {
  Container,
  Section,
  CommitsContent,
  ReadmeContent,
  Empty,
} from './styles'

type RepoParam = RepositoryDTO & { username: string }

/**
 * README section — fetches the README for the selected branch and renders
 * its own loading/empty/success state, independent of the commits section.
 */
const ReadmeSection: React.FC<{ username: string; repo: string }> = ({
  username,
  repo,
}) => {
  const { translate } = useLanguage()
  const { branch } = useBranch()
  const { data: readme, isLoading } = useReadme(username, repo, branch)

  return (
    <Section>
      <Heading>{translate('reposReadme')}</Heading>
      <ReadmeContent>
        {isLoading ? (
          <ActivityIndicator size="small" />
        ) : readme ? (
          <Text>{readme}</Text>
        ) : (
          <Empty>{translate('reposNoReadme')}</Empty>
        )}
      </ReadmeContent>
    </Section>
  )
}

/**
 * Commits section — fetches commits for the selected branch and renders its
 * own loading/empty/success state, independent of the README section.
 */
const CommitsSection: React.FC<{ username: string; repo: string }> = ({
  username,
  repo,
}) => {
  const { translate } = useLanguage()
  const { branch } = useBranch()
  const { data: commits, isLoading } = useCommits(username, repo, branch)

  return (
    <Section>
      <Heading>{translate('reposCommits')}</Heading>
      <CommitsContent>
        {isLoading ? (
          <ActivityIndicator size="small" />
        ) : !commits?.length ? (
          <Empty>{translate('reposNoCommits')}</Empty>
        ) : (
          (commits ?? []).map(commit => (
            <CommitCard
              key={String(commit.id)}
              id={commit.id}
              message={commit.message}
            />
          ))
        )}
      </CommitsContent>
    </Section>
  )
}

const RepositoryContent: React.FC<{ repo: RepoParam }> = ({ repo }) => {
  const { translate } = useLanguage()

  return (
    <ScreenContainer>
      <Container>
        <Content
          title={repo.name}
          text={repo.description ?? translate('reposText')}
        />
        <BranchSwitcher username={repo.username} repo={repo.name} />
        <ReadmeSection username={repo.username} repo={repo.name} />
        <CommitsSection username={repo.username} repo={repo.name} />
      </Container>
    </ScreenContainer>
  )
}

export const RepositoryScreen = () => {
  const { params }: any = useRoute()
  const repo: RepoParam = params?.repo
  const { goBack } = useNavigation()

  useLayoutEffect(() => {
    if (!repo?.name || !repo?.username) goBack()
  }, [])

  if (!repo?.name || !repo?.username) return null

  return (
    <BranchProvider key={repo.id} initialBranch={repo.branch}>
      <RepositoryContent repo={repo} />
    </BranchProvider>
  )
}
