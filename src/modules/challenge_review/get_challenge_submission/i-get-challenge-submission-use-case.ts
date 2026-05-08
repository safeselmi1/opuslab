import { Either } from "../../../utils/either"
import {
  ChallengeNotEnrolled,
  ChallengeNotFound,
  UserNotFound,
} from "../../../utils/types"
import { EnrolledChallengeDTO } from "../../enrolled_challenge/config/enrolled-challenge.dto"

export type GetChallengeSubmissionArgs = {
  challengeId: string
  studentId: string
}

export type GetChallengeSubmissionResult = Either<
  ChallengeNotEnrolled | ChallengeNotFound | UserNotFound,
  EnrolledChallengeDTO
>

export interface IGetChallengeSubmissionUseCase {
  execute(
    args: GetChallengeSubmissionArgs,
  ): Promise<GetChallengeSubmissionResult>
}
