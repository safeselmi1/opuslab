import { Either } from "../../../utils/either"
import {
  CohortFinished,
  CohortNotFound,
  FollowUpSessionNotFound,
  FollowUpSessionNotInCohort,
  InvalidFollowUpSessionStatusTransition,
  SuccessMessage,
} from "../../../utils/types"

export interface IToggleFollowUpSessionStatusUseCase {
  execute(
    args: ToggleFollowUpSessionStatusArgs,
  ): Promise<ToggleFollowUpSessionStatusResult>
}

export type ToggleFollowUpSessionStatusArgs = {
  cohortId: string
  followUpSessionId: string
  status: "canceled" | "done"
}

export type ToggleFollowUpSessionStatusResult = Either<
  | CohortFinished
  | CohortNotFound
  | FollowUpSessionNotFound
  | FollowUpSessionNotInCohort
  | InvalidFollowUpSessionStatusTransition,
  SuccessMessage
>
