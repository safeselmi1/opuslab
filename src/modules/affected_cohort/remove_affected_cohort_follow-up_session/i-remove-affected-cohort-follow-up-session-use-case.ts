import { Either } from "../../../utils/either"
import {
  CohortFinished,
  CohortNotFound,
  EventNotFound,
  FollowUpSessionNotFound,
  FollowUpSessionNotInCohort,
  FollowUpSessionOngoingOrDone,
  NotCohortInstructor,
  SuccessMessage,
} from "../../../utils/types"

export type DeleteAffectedCohortFollowUpSessionArgs = {
  cohortId: string
  followUpSessionId: string
  instructorId: string
}

export type DeleteAffectedCohortFollowUpSessionResult = Either<
  | CohortFinished
  | CohortNotFound
  | EventNotFound
  | FollowUpSessionNotFound
  | FollowUpSessionNotInCohort
  | FollowUpSessionOngoingOrDone
  | NotCohortInstructor,
  SuccessMessage
>

export interface IRemoveAffectedCohortFollowUpSessionUseCase {
  execute(
    args: DeleteAffectedCohortFollowUpSessionArgs,
  ): Promise<DeleteAffectedCohortFollowUpSessionResult>
}
