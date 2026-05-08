import { Either } from "../../../utils/either"
import {
  ChallengeIsRated,
  ChallengeNotEnrolled,
  SuccessMessage,
} from "../../../utils/types"

export interface IUploadChallengeUseCase {
  execute(args: UploadChallengeArgs): Promise<UploadChallengeResult>
}

export type UploadChallengeArgs = {
  challengeId: string
  studentId: string
  studentProjectURL: string
}

export type UploadChallengeResult = Either<
  ChallengeIsRated | ChallengeNotEnrolled,
  SuccessMessage
>
