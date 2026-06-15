/* eslint-disable @typescript-eslint/no-var-requires */
/**
 * Language contract verification (dependency-free).
 *
 * Proves the "language" semantics do not drift across the layers:
 *   mapper -> types -> shared helpers -> card badge / filter chips.
 *
 * Run: npx --yes ts-node --transpile-only scripts/verify-language-contract.ts
 * (or `yarn verify`, which also runs `tsc --noEmit` and eslint first).
 *
 * Exits non-zero on the first failed assertion.
 */
import {
  NO_LANGUAGE,
  availableLanguages,
  filterReposByLanguage,
  languageLabel,
} from '../src/helpers/repo-language'

// Let bare `src/...` specifiers (used inside the app modules) resolve from the
// repo root so we can exercise the REAL mapper, not a copy.
process.env.NODE_PATH = process.cwd()
require('module').Module._initPaths()

const assert = require('assert').strict
const { reposMapper } = require('../src/api/core/api-mappers')
const en = require('../src/providers/languages/translations/messages/english.json')
const es = require('../src/providers/languages/translations/messages/spanish.json')

const NO = en.reposNoLanguage

// Raw GitHub-shaped repos: language null and '' (both "no language"), plus
// distinct default branches that must NEVER surface as a language.
const raw = [
  {
    id: 1,
    name: 'alpha',
    description: 'a',
    language: 'TypeScript',
    stargazers_count: 5,
    default_branch: 'main',
  },
  {
    id: 2,
    name: 'beta',
    description: null,
    language: 'Rust',
    stargazers_count: 0,
    default_branch: 'trunk',
  },
  {
    id: 3,
    name: 'gamma',
    description: 'c',
    language: null,
    stargazers_count: 2,
    default_branch: 'main',
  },
  {
    id: 4,
    name: 'delta',
    description: 'd',
    language: '',
    stargazers_count: 1,
    default_branch: 'develop',
  },
]

const repos = reposMapper(raw)

// 1) Regression: empty/null language must NOT become the branch name.
assert.equal(repos[2].language, null)
assert.equal(repos[2].branch, 'main')
assert.equal(repos[3].language, null)
assert.equal(repos[3].branch, 'develop')
assert.equal(repos[0].language, 'TypeScript')
assert.equal(repos[1].language, 'Rust')

// 2) Buckets are deterministic, no-language last, and no branch leaks in.
const buckets = availableLanguages(repos)
assert.deepEqual(buckets, ['Rust', 'TypeScript', NO_LANGUAGE])
assert.ok(buckets.includes(NO_LANGUAGE))
for (const branch of ['main', 'trunk', 'develop']) {
  assert.ok(!buckets.includes(branch), `branch ${branch} leaked as a language`)
}

// 3) No-drift core: every card badge label is also a filter chip label.
const chipLabels = buckets.map(bucket => languageLabel(bucket, NO))
for (const repo of repos) {
  assert.ok(
    chipLabels.includes(languageLabel(repo.language, NO)),
    `badge "${languageLabel(repo.language, NO)}" is not a selectable chip`
  )
}

// 4) Filter binds to RepositoryDTO.language ONLY (incl. the null bucket).
for (const bucket of buckets) {
  const got = filterReposByLanguage(repos, bucket).map(repo => repo.id)
  const want = repos
    .filter(repo => repo.language === bucket)
    .map(repo => repo.id)
  assert.deepEqual(got, want)
}
assert.deepEqual(
  filterReposByLanguage(repos, NO_LANGUAGE).map(repo => repo.id),
  [3, 4]
)
assert.equal(filterReposByLanguage(repos, undefined).length, repos.length)

// 5) i18n parity: both locales carry the keys and share the same key set.
for (const key of ['reposNoLanguage', 'reposAllLanguages']) {
  assert.ok(key in en, `missing ${key} in english.json`)
  assert.ok(key in es, `missing ${key} in spanish.json`)
}
assert.deepEqual(Object.keys(en).sort(), Object.keys(es).sort())

console.log('language contract verified')
