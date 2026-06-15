declare module '@api' {
  export interface IUserFromList {
    id: number
    username: string
    picture: string
    url: string
  }

  export type IListOfUsers = IUserFromList[]

  export interface CommitDTO {
    id: number
    message: string
  }

  export interface RepositoryDTO {
    id: number
    name: string
    description: string
    language: string
    stars: number
    branch: string
  }

  /**
   * A starred repository belongs to another user, so it carries the
   * `owner` login on top of the regular repository fields. The owner is
   * required to resolve the repository's commits endpoint
   * (`/repos/:owner/:repo/commits`) when the card is opened.
   */
  export interface StarredRepositoryDTO extends RepositoryDTO {
    owner: string
  }

  export interface UserDTO {
    id: number
    username: string
    picture: string
    bio: string
    name: string
    following: number
    repos: number
  }

  export type TListMapper = { [key: string]: any }[]
}
