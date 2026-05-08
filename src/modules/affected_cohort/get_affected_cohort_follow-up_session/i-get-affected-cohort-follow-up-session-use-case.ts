import { Either } from "../../../utils/either"
import {
  CohortNotFound,
  FollowUpSessionNotFound,
  FollowUpSessionNotInCohort,
  NotCohortInstructor,
} from "../../../utils/types"
import { FollowUpSessionDTO } from "../../follow-up_session/config/follow-up-session.dto"

export type GetAffectedCohortFollowUpSessionArgs = {
  cohortId: string
  followUpSessionId: string
  instructorId: string
}

export type GetAffectedCohortFollowUpSessionResult = Either<
  | CohortNotFound
  | FollowUpSessionNotFound
  | FollowUpSessionNotInCohort
  | NotCohortInstructor,
  FollowUpSessionDTO
>

export interface IGetAffectedCohortFollowUpSessionUseCase {
  execute(
    args: GetAffectedCohortFollowUpSessionArgs,
  ): Promise<GetAffectedCohortFollowUpSessionResult>
}
