import { Either } from "../../../utils/either"
import { ChallengeNotFound, UserNotFound } from "../../../utils/types"
import { ChallengeDTO } from "../../challenge/config/challenge.dto"

export type GetReviewChallengeDetailsArgs = {
  challengeId: string
  instructorId: string
}

export type GetReviewChallengeResult = Either<
  ChallengeNotFound | UserNotFound,
  ChallengeDTO
>

export interface IGetReviewChallengeDetailsUseCase {
  execute(
    args: GetReviewChallengeDetailsArgs,
  ): Promise<GetReviewChallengeResult>
}
