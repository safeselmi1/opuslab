import { Category } from "../../../utils/constants"
import { Either } from "../../../utils/either"
import { ChallengeDTO } from "../../challenge/config/challenge.dto"

export interface IListReviewChallengesUseCase {
  execute(args: ListReviewChallengesArgs): Promise<ListReviewChallengesResult>
}
export type ListReviewChallengesArgs = { category?: Category }

export type ListReviewChallengesResult = Either<never, Array<ChallengeDTO>>
