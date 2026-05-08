import { Either } from "../../../utils/either"
import {
  CohortFinished,
  CohortNotFound,
  EventNotFound,
  FollowUpSessionNotFound,
  FollowUpSessionNotInCohort,
  FollowUpSessionOngoingOrDone,
  InvalidDate,
  SuccessMessage,
} from "../../../utils/types"

export interface IRescheduleFollowUpSessionUseCase {
  execute(
    args: RescheduleFollowUpSessionArgs,
  ): Promise<RescheduleFollowUpSessionResult>
}

export type RescheduleFollowUpSessionArgs = {
  cohortId: string
  endDate: Date
  followUpSessionId: string
  startDate: Date
}

export type RescheduleFollowUpSessionResult = Either<
  | CohortFinished
  | CohortNotFound
  | EventNotFound
  | FollowUpSessionNotFound
  | FollowUpSessionNotInCohort
  | FollowUpSessionOngoingOrDone
  | InvalidDate,
  SuccessMessage
>
