import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import { DEFAULT_FILTER, RepoFilter } from 'src/data/repo-filter'

interface RepoFilterContextValue {
  currentFilter: RepoFilter
  applyFilter: (filter: RepoFilter) => void
  resetFilter: () => void
}

const RepoFilterContext = createContext<RepoFilterContextValue>({
  currentFilter: DEFAULT_FILTER,
  applyFilter: () => {},
  resetFilter: () => {},
})

/**
 * Repo Filter Provider
 * @description Holds the current repository filter state.
 * Scoped to the root navigator so both UserScreen and FiltersScreen
 * (modal) can access the same context. UserScreen calls resetFilter
 * on mount to clear state when switching between users.
 */
export const RepoFilterProvider: React.FC = ({ children }) => {
  const [currentFilter, setCurrentFilter] = useState<RepoFilter>(DEFAULT_FILTER)

  const applyFilter = useCallback((filter: RepoFilter) => {
    setCurrentFilter(filter)
  }, [])

  const resetFilter = useCallback(() => {
    setCurrentFilter(DEFAULT_FILTER)
  }, [])

  const value = useMemo(
    () => ({ currentFilter, applyFilter, resetFilter }),
    [currentFilter, applyFilter, resetFilter]
  )

  return (
    <RepoFilterContext.Provider value={value}>
      {children}
    </RepoFilterContext.Provider>
  )
}

export const useRepoFilter = () => useContext(RepoFilterContext)
