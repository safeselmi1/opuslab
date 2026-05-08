import { Either } from "../../../utils/either"
import { ChallengeNotFound } from "../../../utils/types"
import { EnrolledChallengeDTO } from "../../enrolled_challenge/config/enrolled-challenge.dto"

export interface IListChallengeSubmissionsUseCase {
  execute(challengeId: string): Promise<ListChallengeSubmissionsResult>
}

export type ListChallengeSubmissionsResult = Either<
  ChallengeNotFound,
  Array<EnrolledChallengeDTO>
>
