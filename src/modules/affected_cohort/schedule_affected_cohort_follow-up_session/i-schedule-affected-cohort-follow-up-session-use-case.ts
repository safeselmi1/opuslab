import { Either } from "../../../utils/either"
import {
  CohortFinished,
  CohortNotFound,
  InvalidDate,
  MaterialAlreadyLinked,
  MaterialNotFound,
  NotCohortInstructor,
  SuccessMessage,
} from "../../../utils/types"

export interface IScheduleAffectedFollowUpSessionUseCase {
  execute(
    args: ScheduleAffectedCohortFollowUpSessionArgs,
  ): Promise<ScheduleAffectedCohortFollowUpSessionResult>
}

export type ScheduleAffectedCohortFollowUpSessionArgs = {
  cohortId: string
  endDate: Date
  instructorId: string
  material?: {
    deadline: Date
    materialId: string
  }
  startDate: Date
  title: string
}

export type ScheduleAffectedCohortFollowUpSessionResult = Either<
  | CohortFinished
  | CohortNotFound
  | InvalidDate
  | MaterialAlreadyLinked
  | MaterialNotFound
  | NotCohortInstructor,
  SuccessMessage
>
