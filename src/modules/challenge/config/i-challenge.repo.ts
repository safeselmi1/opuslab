import { Category } from "src/utils/constants"

import { Challenge } from "./challenge.domain"

export type GetChallengeByIdArgs = {
  challengeId: string
  language?: string
}

export interface IChallengeRepo {
  getById(args: GetChallengeByIdArgs): Promise<Challenge | null>
  list(args?: ListChallengesArgs): Promise<Array<Challenge>>
  save(args: Challenge): Promise<void>
}

export type ListChallengesArgs = {
  category?: Category
  language?: string
}
