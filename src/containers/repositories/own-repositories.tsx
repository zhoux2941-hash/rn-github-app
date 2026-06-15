import { UserDTO } from '@api'
import React from 'react'
import { RepositoryCard } from 'src/components/repository-card'
import { Spinner } from 'src/components/spinner'
import { useRepos } from 'src/api/hooks/queries/use-repos'
import { ReposContainer } from './styles'

/**
 * Own Repositories panel
 * @description Renders the repositories owned by the profile user. It reads
 * exclusively from the `['repos', username]` cache, so its loading state is
 * independent from the starred list and never shows another tab's data.
 *
 * @author Efraa
 */
export const OwnRepositories: React.FC<{ user: UserDTO }> = ({ user }) => {
  const { data: repos, isSuccess } = useRepos(user.username)

  if (!isSuccess) return <Spinner />

  return (
    <ReposContainer>
      {repos?.map(repo => (
        <RepositoryCard repo={repo} username={user.username} key={repo.id} />
      ))}
    </ReposContainer>
  )
}
