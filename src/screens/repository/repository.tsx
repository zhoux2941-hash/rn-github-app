import React, { useLayoutEffect } from 'react'
import { useRoute } from '@react-navigation/core'
import { useNavigation } from 'src/hooks/use-navigation'
import { useCommits } from 'src/api/hooks/queries/use-repo-commits'
import { useBranch } from 'src/contexts/branch-context'
import { BranchProvider } from 'src/contexts/branch-context'
import { BranchSwitcher } from 'src/components/branch-switcher'
import { ReadmeContent } from 'src/components/readme-content'
import { Spinner } from 'src/components/spinner'
import { EmptyState } from 'src/components/empty-state'
import { Content, Heading } from 'src/components/typographies/typographies'
import { useLanguage } from 'src/providers/languages'
import { Container, Section, Divider } from './styles'
import { CommitCard } from 'src/components/commit-card'

const CommitsSection = ({
  username,
  repo,
}: {
  username: string
  repo: string
}) => {
  const { branch } = useBranch()
  const { translate } = useLanguage()
  const { data: commits, isLoading, isError } = useCommits(
    username,
    repo,
    branch
  )

  if (isLoading) return <Spinner />

  if (isError || !commits?.length) {
    return <EmptyState message={translate('reposNoCommits') ?? 'No commits on this branch'} />
  }

  return (
    <Section>
      <Heading>{translate('reposCommits')}</Heading>
      {commits.map(commit => (
        <CommitCard key={String(commit.id)} id={commit.id} message={commit.message} />
      ))}
    </Section>
  )
}

const ReadmeSection = ({
  username,
  repo,
}: {
  username: string
  repo: string
}) => {
  const { branch } = useBranch()

  return (
    <Section>
      <ReadmeContent username={username} repo={repo} branch={branch} />
    </Section>
  )
}

const RepositoryContent = ({
  repo,
}: {
  repo: { name: string; username: string; description?: string }
}) => {
  const { translate } = useLanguage()

  return (
    <Container showsVerticalScrollIndicator={false}>
      <Content
        title={repo.name}
        text={repo.description ?? translate('reposText')}
      />
      <BranchSwitcher username={repo.username} repo={repo.name} />
      <Divider />
      <CommitsSection username={repo.username} repo={repo.name} />
      <Divider />
      <ReadmeSection username={repo.username} repo={repo.name} />
    </Container>
  )
}

export const RepositoryScreen = () => {
  const {
    params: { repo },
  }: any = useRoute()

  const { goBack } = useNavigation()

  useLayoutEffect(() => {
    if (!repo?.name || !repo?.username) goBack()
  }, [])

  if (!repo?.name || !repo?.username) return null

  return (
    <BranchProvider defaultBranch={repo?.branch ?? 'main'}>
      <RepositoryContent repo={repo} />
    </BranchProvider>
  )
}
