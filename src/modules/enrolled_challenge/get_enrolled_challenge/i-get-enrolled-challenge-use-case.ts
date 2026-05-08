import { Either } from "../../../utils/either"
import { ChallengeNotEnrolled, ChallengeNotFound } from "../../../utils/types"
import { EnrolledChallengeDTO } from "../config/enrolled-challenge.dto"

export type GetEnrolledChallengeArgs = {
  challengeId: string
  studentId: string
}

export type GetEnrolledChallengeResult = Either<
  ChallengeNotEnrolled | ChallengeNotFound,
  EnrolledChallengeDTO
>

export interface IGetEnrolledChallengeUseCase {
  execute(args: GetEnrolledChallengeArgs): Promise<GetEnrolledChallengeResult>
}
