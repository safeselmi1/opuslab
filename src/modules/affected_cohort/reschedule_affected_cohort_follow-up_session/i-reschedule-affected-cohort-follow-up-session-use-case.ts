import { Either } from "../../../utils/either"
import {
  CohortFinished,
  CohortNotFound,
  EventNotFound,
  FollowUpSessionNotFound,
  FollowUpSessionNotInCohort,
  FollowUpSessionOngoingOrDone,
  InvalidDate,
  NotCohortInstructor,
  SuccessMessage,
} from "../../../utils/types"

export interface IRescheduleAffectedCohortFollowUpSessionUseCase {
  execute(
    args: RescheduleAffectedCohortFollowUpSessionArgs,
  ): Promise<RescheduleAffectedCohortFollowUpSessionResult>
}

export type RescheduleAffectedCohortFollowUpSessionArgs = {
  cohortId: string
  endDate: Date
  followUpSessionId: string
  instructorId: string
  startDate: Date
}

export type RescheduleAffectedCohortFollowUpSessionResult = Either<
  | CohortFinished
  | CohortNotFound
  | EventNotFound
  | FollowUpSessionNotFound
  | FollowUpSessionNotInCohort
  | FollowUpSessionOngoingOrDone
  | InvalidDate
  | NotCohortInstructor,
  SuccessMessage
>
