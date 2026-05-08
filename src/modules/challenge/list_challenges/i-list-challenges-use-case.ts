import { Category } from "../../../utils/constants"
import { Either } from "../../../utils/either"
import { ChallengeDTO } from "../config/challenge.dto"

export type CreateChallengeResult = Either<never, Array<ChallengeDTO>>
export interface IListChallengesUseCase {
  execute(args: ListChallengesArgs): Promise<CreateChallengeResult>
}

export type ListChallengesArgs = { category?: Category }
