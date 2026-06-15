import { TTranslateAttrs } from 'src/providers/languages/translations'

/**
 * Get Repo Language Display
 * @description Single source of truth for how a repo's language
 * is rendered — used by both the card badge and the filter chips.
 * This guarantees the display contract never drifts between UI and filtering.
 *
 * @param language The raw language value from RepositoryDTO (string | null)
 * @param translate The i18n translate function
 * @returns A human-readable display string
 */
export const getRepoLanguageDisplay = (
  language: string | null,
  translate: TTranslateAttrs
): string => (language !== null ? language : translate('unknownLanguage'))
