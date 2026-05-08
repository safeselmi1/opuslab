import { HttpStatus } from "@nestjs/common"

import { Either } from "../../../utils/either"
import {
  ChallengeNotFound,
  ScoreInsufficient,
  SuccessMessage,
} from "../../../utils/types"

export interface IStartChallengeUseCase {
  execute(args: StartChallengeArgs): Promise<StartChallengeResult>
}

export type StartChallengeArgs = {
  challengeId: string
  studentId: string
}

export type StartChallengeResult = Either<
  ChallengeAlreadyEnrolled | ChallengeNotFound | ScoreInsufficient,
  SuccessMessage
>

type ChallengeAlreadyEnrolled = {
  code: "challenge_already_enrolled"
  message: string
  status: HttpStatus.CONFLICT
}
