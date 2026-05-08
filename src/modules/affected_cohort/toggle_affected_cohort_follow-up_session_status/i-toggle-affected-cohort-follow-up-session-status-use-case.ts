import { Either } from "../../../utils/either"
import {
  CohortFinished,
  CohortNotFound,
  FollowUpSessionNotFound,
  FollowUpSessionNotInCohort,
  InvalidFollowUpSessionStatusTransition,
  NotCohortInstructor,
  SuccessMessage,
} from "../../../utils/types"

export interface IToggleFollowUpSessionUseCase {
  execute(args: ToggleFollowUpSessionArgs): Promise<ToggleFollowUpSessionResult>
}

export type ToggleFollowUpSessionArgs = {
  cohortId: string
  followUpSessionId: string
  instructorId: string
  status: "canceled" | "done"
}

export type ToggleFollowUpSessionResult = Either<
  | CohortFinished
  | CohortNotFound
  | FollowUpSessionNotFound
  | FollowUpSessionNotInCohort
  | InvalidFollowUpSessionStatusTransition
  | NotCohortInstructor,
  SuccessMessage
>
