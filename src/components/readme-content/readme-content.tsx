import React, { memo } from 'react'
import { useReadme } from 'src/api/hooks/queries/use-repo-readme'
import { Spinner } from 'src/components/spinner'
import { Heading } from 'src/components/typographies/typographies'
import { EmptyState } from 'src/components/empty-state'
import { useLanguage } from 'src/providers/languages'
import { ReadmeContainer, ReadmeText } from './styles'

interface ReadmeContentProps {
  username: string
  repo: string
  branch: string
}

export const ReadmeContent = memo<ReadmeContentProps>(
  ({ username, repo, branch }) => {
    const { translate } = useLanguage()
    const { data: readme, isLoading, isError } = useReadme(
      username,
      repo,
      branch
    )

    if (isLoading) return <Spinner />

    if (isError || !readme?.content) {
      return <EmptyState message={translate('reposNoReadme')} />
    }

    return (
      <ReadmeContainer>
        <Heading>README</Heading>
        <ReadmeText>{readme.content}</ReadmeText>
      </ReadmeContainer>
    )
  }
)
