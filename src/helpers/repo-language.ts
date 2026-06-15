import type { RepositoryDTO } from '@api'

/**
 * Repository language contract — single source of truth.
 *
 * `RepositoryDTO.language` (string | null) is the ONLY field representing a
 * repo's primary programming language. `null` is the "no detected language"
 * bucket. The card badge, the filter chips and the filter predicate must all
 * derive from this field through the helpers below so their meaning cannot
 * drift apart. No other field (never `branch`/`default_branch`) may stand in
 * for it.
 */

// Canonical key for the "no detected language" bucket. Kept as null to mirror
// GitHub's raw payload and make it impossible to confuse with a real language.
export const NO_LANGUAGE = null

// A real language string, or the no-language bucket.
export type LanguageBucket = string | null

// A selected filter: a bucket, or undefined which means "All".
export type LanguageFilter = LanguageBucket | undefined

/**
 * Label shown wherever a language appears. The card badge AND the filter chips
 * both call this, so the text a user sees on a badge always matches the chip.
 */
export const languageLabel = (
  language: LanguageBucket,
  noLanguageLabel: string
): string => language ?? noLanguageLabel

/**
 * Distinct language buckets present in a repo set, in a deterministic order:
 * real languages A–Z, then the no-language bucket last (only if any repo has it).
 */
export const availableLanguages = (
  repos: RepositoryDTO[]
): LanguageBucket[] => {
  const real = Array.from(
    new Set(
      repos.map(repo => repo.language).filter((l): l is string => l != null)
    )
  ).sort((a, b) => a.localeCompare(b))

  return repos.some(repo => repo.language == null)
    ? [...real, NO_LANGUAGE]
    : real
}

/**
 * Filter that binds to `RepositoryDTO.language` ONLY. `undefined` means no
 * filter (All). Strict equality so the null bucket matches null repos.
 */
export const filterReposByLanguage = (
  repos: RepositoryDTO[],
  selected: LanguageFilter
): RepositoryDTO[] =>
  selected === undefined
    ? repos
    : repos.filter(repo => repo.language === selected)
