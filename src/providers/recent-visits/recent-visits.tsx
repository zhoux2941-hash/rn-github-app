import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import { getVisitKey, RecentVisit, RecentVisitInput } from './state'

/** Maximum number of deduped entries kept in the session source. */
const RECENT_VISITS_LIMIT = 10

interface IRecentVisitsContext {
  visits: RecentVisit[]
  addVisit: (visit: RecentVisitInput) => void
  clear: () => void
}

export const RecentVisitsContext = createContext<IRecentVisitsContext>({
  visits: [],
  addVisit: () => {},
  clear: () => {},
})

/**
 * Recent Visits Provider
 * @description Single session-level source for the users and repositories
 * the user has opened. Entries are deduped per entity and ordered by the
 * most recent visit; re-visiting an entity bumps it back to the top.
 * @author Efraa
 */
export const RecentVisitsProvider: React.FC = ({ children }) => {
  const [visits, setVisits] = useState<RecentVisit[]>([])

  const addVisit = useCallback((visit: RecentVisitInput) => {
    const key = getVisitKey(visit)
    const entry = { ...visit, key, visitedAt: Date.now() } as RecentVisit

    setVisits(prev =>
      [entry, ...prev.filter(item => item.key !== key)].slice(
        0,
        RECENT_VISITS_LIMIT
      )
    )
  }, [])

  const clear = useCallback(() => setVisits([]), [])

  const value = useMemo(
    () => ({ visits, addVisit, clear }),
    [visits, addVisit, clear]
  )

  return (
    <RecentVisitsContext.Provider value={value}>
      {children}
    </RecentVisitsContext.Provider>
  )
}

export const useRecentVisits = () => useContext(RecentVisitsContext)
