import { Either } from "../../../utils/either"
import {
  CohortFinished,
  CohortNotFound,
  EventNotFound,
  FollowUpSessionNotFound,
  FollowUpSessionNotInCohort,
  FollowUpSessionOngoingOrDone,
  SuccessMessage,
} from "../../../utils/types"

export interface IRemoveFollowUpSessionUseCase {
  execute(args: RemoveFollowUpSessionArgs): Promise<RemoveFollowUpSessionResult>
}

export type RemoveFollowUpSessionArgs = {
  cohortId: string
  followUpSessionId: string
}

export type RemoveFollowUpSessionResult = Either<
  | CohortFinished
  | CohortNotFound
  | EventNotFound
  | FollowUpSessionNotFound
  | FollowUpSessionNotInCohort
  | FollowUpSessionOngoingOrDone,
  SuccessMessage
>
