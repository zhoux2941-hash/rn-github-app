import { RepositoryDTO } from '@api'

/**
 * Recent Visit Kind
 * @description The two entity kinds tracked by the shared session source.
 */
export enum RecentVisitKind {
  user = 'user',
  repository = 'repository',
}

/**
 * @description Minimal user data needed to render a recent chip and
 * navigate to the user screen (matches the params UserCard already sends).
 */
export interface RecentUserPayload {
  username: string
  picture: string
  url: string
}

export interface RecentUserVisit {
  kind: RecentVisitKind.user
  payload: RecentUserPayload
}

export interface RecentRepositoryVisit {
  kind: RecentVisitKind.repository
  payload: {
    repo: RepositoryDTO
    username: string
  }
}

/** A visit before it is stored (no identity/timestamp yet). */
export type RecentVisitInput = RecentUserVisit | RecentRepositoryVisit

/** Identity + ordering metadata attached when a visit is stored. */
interface RecentVisitMeta {
  key: string
  visitedAt: number
}

/** A visit as held by the provider, with a dedupe key and visit time. */
export type RecentVisit =
  | (RecentUserVisit & RecentVisitMeta)
  | (RecentRepositoryVisit & RecentVisitMeta)

/**
 * Get Visit Key
 * @description Stable identity used to dedupe same-kind entries. Includes
 * the kind so a user and a repository sharing a name never collide.
 */
export const getVisitKey = (visit: RecentVisitInput): string =>
  visit.kind === RecentVisitKind.user
    ? `user:${visit.payload.username}`
    : `repo:${visit.payload.username}/${visit.payload.repo.name}`
