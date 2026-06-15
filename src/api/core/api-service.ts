import { readonly } from 'src/helpers/readonly'
import { API } from './api-connection'
import { API_PER_PAGE } from '@env'
import {
  branchesMapper,
  commitsMapper,
  reposMapper,
  userMapper,
  usersMapper,
} from './api-mappers'

const DEFAULT_PER_PAGE = Number(API_PER_PAGE)

/**
 * Domains or resources
 * @author Efraa
 */
const DOMAIN = readonly({
  users: '/users',
  repos: '/repos',
  commits: (username: string, repo: string) =>
    `/repos/${username}/${repo}/commits`,
  branches: (username: string, repo: string) =>
    `/repos/${username}/${repo}/branches`,
  readme: (username: string, repo: string) =>
    `/repos/${username}/${repo}/readme`,
})

/**
 * Get users
 * @param {number} perPage Default {API_PER_PAGE}
 * @param {number} since Last user ID delivered in the list above,
 * this only applies if you want to paginate your data.
 *
 * @returns {Promise<Array>} List of objects formatted by a custom mapper
 *
 * @author Efraa
 */
export const getUsers = async (per_page = DEFAULT_PER_PAGE, since?: number) => {
  const collection = (
    await API.get(DOMAIN.users, {
      params: {
        per_page,
        since,
      },
    })
  ).data

  return usersMapper(collection)
}

export const getUser = async (username: string) => {
  const user = (await API.get(`${DOMAIN.users}/${username}`)).data

  return userMapper(user)
}

export const getRepos = async (
  username: string,
  per_page = DEFAULT_PER_PAGE
) => {
  const repos = (
    await API.get(`${DOMAIN.users}/${username}/repos`, {
      params: {
        per_page,
      },
    })
  ).data

  return reposMapper(repos)
}

export const getCommits = async (
  username: string,
  repo: string,
  branch?: string,
  per_page = DEFAULT_PER_PAGE
) => {
  try {
    const commits = (
      await API.get(DOMAIN.commits(username, repo), {
        params: {
          per_page,
          sha: branch,
        },
      })
    ).data

    return commitsMapper(commits)
  } catch (err) {
    // An empty/orphan branch returns 404/409 — treat as "no commits"
    // so the section shows its own empty state instead of an error.
    if ([404, 409].includes((err as any)?.response?.status)) return []
    throw err
  }
}

export const getBranches = async (
  username: string,
  repo: string,
  per_page = DEFAULT_PER_PAGE
) => {
  const branches = (
    await API.get(DOMAIN.branches(username, repo), {
      params: {
        per_page,
      },
    })
  ).data

  return branchesMapper(branches)
}

export const getReadme = async (
  username: string,
  repo: string,
  branch?: string
): Promise<string | null> => {
  try {
    const readme = (
      await API.get<string>(DOMAIN.readme(username, repo), {
        params: {
          ref: branch,
        },
        // Raw media type returns the file contents as plain text,
        // avoiding base64 decoding on the client.
        headers: {
          Accept: 'application/vnd.github.v3.raw',
        },
      })
    ).data

    return readme
  } catch (err) {
    // No README on this branch — return null so the query succeeds
    // with empty data and renders an empty state, not an error.
    if ((err as any)?.response?.status === 404) return null
    throw err
  }
}
