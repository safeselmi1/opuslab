import { Either } from "../../../utils/either"
import {
  ChallengeNotEnrolled,
  ChallengeNotFound,
  UserNotFound,
} from "../../../utils/types"
import { ChallengeDTO } from "../../challenge/config/challenge.dto"

export type GetChallengeArgs = {
  challengeId: string
  studentId: string
}

export type GetChallengeResult = Either<
  ChallengeNotEnrolled | ChallengeNotFound | UserNotFound,
  ChallengeDTO
>

export interface IGetChallengeDetailsUseCase {
  execute(args: GetChallengeArgs): Promise<GetChallengeResult>
}
