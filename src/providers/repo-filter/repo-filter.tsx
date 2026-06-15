import React, { createContext, useContext, useMemo, useState } from 'react'
import {
  LanguageFilter,
  RepoFilterState,
  repoFilterInitialState,
} from './state'

interface RepoFilterContextValue {
  state: RepoFilterState
  setSelectedLanguage: (language: LanguageFilter) => void
  setAvailableLanguages: (languages: (string | null)[]) => void
}

export const RepoFilterContext = createContext<RepoFilterContextValue>({
  state: repoFilterInitialState,
  setSelectedLanguage: () => {},
  setAvailableLanguages: () => {},
})

/**
 * Repo Filter Provider
 * @description Provides language filter state shared between
 * the Repositories container (which populates available languages
 * and reads the selected filter) and the FiltersScreen (which
 * renders filter options and lets the user pick one).
 */
export const RepoFilterProvider: React.FC = ({ children }) => {
  const [state, setState] = useState<RepoFilterState>(repoFilterInitialState)

  const setSelectedLanguage = (language: LanguageFilter) =>
    setState(prev => ({ ...prev, selectedLanguage: language }))

  const setAvailableLanguages = (languages: (string | null)[]) =>
    setState(prev => ({ ...prev, availableLanguages: languages }))

  const value = useMemo(
    () => ({ state, setSelectedLanguage, setAvailableLanguages }),
    [state]
  )

  return (
    <RepoFilterContext.Provider value={value} {...{ children }} />
  )
}

export const useRepoFilter = () => useContext(RepoFilterContext)
