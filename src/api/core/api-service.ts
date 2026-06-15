import { readonly } from 'src/helpers/readonly'
import { TConnectionType } from '@api'
import { API } from './api-connection'
import { API_PER_PAGE } from '@env'
import {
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
  connections: (username: string, type: TConnectionType) =>
    `/users/${username}/${type}`,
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
  per_page = DEFAULT_PER_PAGE
) => {
  const repos = (
    await API.get(DOMAIN.commits(username, repo), {
      params: {
        per_page,
      },
    })
  ).data

  return commitsMapper(repos)
}

/**
 * Get user connections
 * @param {string} username Owner of the followers/following list.
 * @param {TConnectionType} type Either "followers" or "following".
 * @param {number} perPage Default {API_PER_PAGE}
 * @param {number} page Page number, this endpoint paginates by page (not by id).
 *
 * @returns {Promise<Array>} List of users formatted by the shared users mapper.
 *
 * @author Efraa
 */
export const getUserConnections = async (
  username: string,
  type: TConnectionType,
  per_page = DEFAULT_PER_PAGE,
  page = 1
) => {
  const collection = (
    await API.get(DOMAIN.connections(username, type), {
      params: {
        per_page,
        page,
      },
    })
  ).data

  return usersMapper(collection)
}
