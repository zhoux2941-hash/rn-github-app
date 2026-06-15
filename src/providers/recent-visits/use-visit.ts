import { RepositoryDTO } from '@api'
import { useNavigation } from 'src/hooks/use-navigation'
import { SCREENS } from 'src/providers/navigation/constants'
import { useRecentVisits } from './recent-visits'
import { RecentUserPayload, RecentVisitKind } from './state'

/**
 * use Visit Hook
 * @description Unified entry point for opening a user or repository: it
 * records the visit in the shared session source and then navigates. Every
 * place that opens an entity (discover list, profile repos, the recent
 * strip) should use this so navigation and recording stay consistent.
 * @author Efraa
 */
export const useVisit = () => {
  const { navigate } = useNavigation()
  const { addVisit } = useRecentVisits()

  const openUser = (payload: RecentUserPayload) => {
    addVisit({ kind: RecentVisitKind.user, payload })
    navigate(SCREENS.user, payload)
  }

  const openRepository = (repo: RepositoryDTO, username: string) => {
    addVisit({ kind: RecentVisitKind.repository, payload: { repo, username } })
    navigate(SCREENS.repository, { repo: { ...repo, username } })
  }

  return { openUser, openRepository }
}
