import { Category } from "../../../utils/constants"
import { Either } from "../../../utils/either"
import { ChallengeMetadata, UserNotFound } from "../../../utils/types"

export interface IListChallengesMetadataUseCase {
  execute(
    args: ListChallengesMetadataArgs,
  ): Promise<ListChallengesMetadataResult>
}

export type ListChallengesMetadataArgs = {
  category?: Category
  studentId: string
}

export type ListChallengesMetadataResult = Either<
  UserNotFound,
  Array<ChallengeMetadata>
>
