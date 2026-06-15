import React, {
  createContext,
  FC,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import { DEFAULT_REPO_FILTERS, RepoFilters } from 'src/api/core/repo-filters'

type RepoFiltersContextValue = {
  getFilters: (username: string) => RepoFilters
  setFilters: (username: string, filters: RepoFilters) => void
}

type FiltersByUser = Record<string, RepoFilters>

const RepoFiltersContext = createContext<RepoFiltersContextValue>({
  getFilters: () => DEFAULT_REPO_FILTERS,
  setFilters: () => {},
})

/**
 * Repo Filters Provider
 * @description Holds the repository filters of every visited user keyed by
 * username. Keying by username keeps each profile independent, so switching
 * to another user never carries over the previous one's filters.
 *
 * @author Efraa
 */
export const RepoFiltersProvider: FC = ({ children }) => {
  const [filtersByUser, setFiltersByUser] = useState<FiltersByUser>({})

  const getFilters = useCallback(
    (username: string) => filtersByUser[username] ?? DEFAULT_REPO_FILTERS,
    [filtersByUser]
  )

  const setFilters = useCallback(
    (username: string, filters: RepoFilters) =>
      setFiltersByUser(prev => ({ ...prev, [username]: filters })),
    []
  )

  const value = useMemo(() => ({ getFilters, setFilters }), [
    getFilters,
    setFilters,
  ])

  return (
    <RepoFiltersContext.Provider value={value}>
      {children}
    </RepoFiltersContext.Provider>
  )
}

export const useRepoFilters = () => useContext(RepoFiltersContext)
