import React, { createContext, useCallback, useMemo, useState } from 'react'
import { RecentVisit } from '@api'
import { RepositoryDTO } from '@api'
import { SCREENS } from 'src/providers/navigation/constants'
import { MAX_RECENT_VISITS } from './constants'

interface IRecentVisitsContext {
  visits: RecentVisit[]
  recordUserVisit: (data: {
    picture: string
    username: string
    url: string
  }) => void
  recordRepoVisit: (data: { repo: RepositoryDTO; username: string }) => void
  removeVisit: (id: string) => void
  clearVisits: () => void
}

export const RecentVisitsContext = createContext<IRecentVisitsContext>({
  visits: [],
  recordUserVisit: () => {},
  recordRepoVisit: () => {},
  removeVisit: () => {},
  clearVisits: () => {},
})

const toSortedArray = (map: Map<string, RecentVisit>): RecentVisit[] =>
  [...map.values()].sort((a, b) => b.timestamp - a.timestamp)

const trimOldest = (map: Map<string, RecentVisit>): void => {
  if (map.size <= MAX_RECENT_VISITS) return
  let oldestKey: string | null = null
  let oldestTs = Infinity
  for (const [key, visit] of map) {
    if (visit.timestamp < oldestTs) {
      oldestTs = visit.timestamp
      oldestKey = key
    }
  }
  if (oldestKey) map.delete(oldestKey)
}

/**
 * Recent Visits Provider
 * @description Session-level data source for recently visited users and repos.
 * Keeps a deduplicated, most-recent-first list capped at MAX_RECENT_VISITS.
 */
export const RecentVisitsProvider: React.FC = ({ children }) => {
  const [map, setMap] = useState<Map<string, RecentVisit>>(new Map())

  const recordUserVisit = useCallback(
    (data: { picture: string; username: string; url: string }) => {
      const id = `user:${data.username}`
      const visit: RecentVisit = {
        id,
        type: 'user',
        timestamp: Date.now(),
        title: `@${data.username}`,
        subtitle: 'GitHub',
        imageUri: data.picture,
        screen: SCREENS.user,
        params: {
          picture: data.picture,
          username: data.username,
          url: data.url,
        },
      }

      setMap(prev => {
        const next = new Map(prev)
        next.delete(id)
        next.set(id, visit)
        trimOldest(next)
        return next
      })
    },
    []
  )

  const recordRepoVisit = useCallback(
    (data: { repo: RepositoryDTO; username: string }) => {
      const id = `repo:${data.username}/${data.repo.name}`
      const visit: RecentVisit = {
        id,
        type: 'repository',
        timestamp: Date.now(),
        title: data.repo.name,
        subtitle: data.username,
        screen: SCREENS.repository,
        params: {
          repo: { ...data.repo, username: data.username },
        },
      }

      setMap(prev => {
        const next = new Map(prev)
        next.delete(id)
        next.set(id, visit)
        trimOldest(next)
        return next
      })
    },
    []
  )

  const removeVisit = useCallback((id: string) => {
    setMap(prev => {
      const next = new Map(prev)
      next.delete(id)
      return next
    })
  }, [])

  const clearVisits = useCallback(() => {
    setMap(new Map())
  }, [])

  const value = useMemo<IRecentVisitsContext>(
    () => ({
      visits: toSortedArray(map),
      recordUserVisit,
      recordRepoVisit,
      removeVisit,
      clearVisits,
    }),
    [map, recordUserVisit, recordRepoVisit, removeVisit, clearVisits]
  )

  return (
    <RecentVisitsContext.Provider value={value}>
      {children}
    </RecentVisitsContext.Provider>
  )
}

export const useRecentVisits = () => React.useContext(RecentVisitsContext)
