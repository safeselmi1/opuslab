import { Either } from "../../../utils/either"
import {
  CohortNotFound,
  FollowUpSessionNotFound,
  FollowUpSessionNotInCohort,
} from "../../../utils/types"
import { FollowUpSessionDTO } from "../config/follow-up-session.dto"

export type GetFollowUpSessionArgs = {
  cohortId: string
  followUpSessionId: string
}

export type GetFollowUpSessionResult = Either<
  CohortNotFound | FollowUpSessionNotFound | FollowUpSessionNotInCohort,
  FollowUpSessionDTO
>

export interface IGetFollowUpSessionUseCase {
  execute(args: GetFollowUpSessionArgs): Promise<GetFollowUpSessionResult>
}
