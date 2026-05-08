import { Either } from "../../../utils/either"
import {
  ChallengeMetadata,
  ChallengeNotFound,
  UserNotFound,
} from "../../../utils/types"

export type GetChallengeMetadataArgs = {
  challengeId: string
  studentId: string
}

export type GetChallengeMetadataResult = Either<
  ChallengeNotFound | UserNotFound,
  ChallengeMetadata
>

export interface IGetChallengeMetadataUseCase {
  execute(args: GetChallengeMetadataArgs): Promise<GetChallengeMetadataResult>
}
