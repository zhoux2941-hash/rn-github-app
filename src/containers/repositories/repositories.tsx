import { UserDTO } from '@api'
import React, { useState } from 'react'
import { Content } from 'src/components/typographies/typographies'
import { useLanguage } from 'src/providers/languages'
import { Container } from './styles'
import { RepoTabs, RepoTab } from './repo-tabs'
import { OwnRepositories } from './own-repositories'
import { StarredRepositories } from './starred-repositories'

/**
 * Repositories
 * @description Owns the active tab and renders only the selected panel. Mounting
 * a single panel at a time means each list draws from its own query cache and
 * loading state, so switching tabs can never flash the previous list's data.
 *
 * @author Efraa
 */
export const Repositories: React.FC<{ user: UserDTO }> = ({ user }) => {
  const { translate } = useLanguage()
  const [active, setActive] = useState<RepoTab>('own')

  return (
    <Container>
      <Content title={translate('repos')} text={translate('reposText')} />
      <RepoTabs active={active} onChange={setActive} />
      {active === 'own' ? (
        <OwnRepositories user={user} />
      ) : (
        <StarredRepositories user={user} />
      )}
    </Container>
  )
}
