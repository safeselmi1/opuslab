import { Either } from "../../../utils/either"
import { ChallengeNotFound } from "../../../utils/types"
import { ChallengeDTO } from "../config/challenge.dto"

export type GetChallengeResult = Either<ChallengeNotFound, ChallengeDTO>

export interface IGetChallengeUseCase {
  execute(challengeId: string): Promise<GetChallengeResult>
}
