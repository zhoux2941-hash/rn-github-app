import { readonly } from 'src/helpers/readonly'

export type LanguageFilter = string | null | 'ALL'

export interface RepoFilterState {
  selectedLanguage: LanguageFilter
  availableLanguages: (string | null)[]
}

export const repoFilterInitialState: RepoFilterState = readonly({
  selectedLanguage: 'ALL' as LanguageFilter,
  availableLanguages: [],
})
