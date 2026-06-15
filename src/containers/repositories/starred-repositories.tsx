import { UserDTO } from '@api'
import React from 'react'
import { RepositoryCard } from 'src/components/repository-card'
import { Spinner } from 'src/components/spinner'
import { useStarred } from 'src/api/hooks/queries/use-starred'
import { ReposContainer } from './styles'

/**
 * Starred Repositories panel
 * @description Renders the repositories the profile user starred. Each card is
 * opened with the repository's own `owner`, not the profile user, so the
 * commits endpoint resolves correctly. It reads exclusively from the
 * `['starred', username]` cache, keeping it isolated from the own-repos list.
 *
 * @author Efraa
 */
export const StarredRepositories: React.FC<{ user: UserDTO }> = ({ user }) => {
  const { data: starred, isSuccess } = useStarred(user.username)

  if (!isSuccess) return <Spinner />

  return (
    <ReposContainer>
      {starred?.map(repo => (
        <RepositoryCard repo={repo} username={repo.owner} key={repo.id} />
      ))}
    </ReposContainer>
  )
}
