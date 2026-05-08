import { Either } from "../../../utils/either"
import {
  CohortFinished,
  CohortNotFound,
  InvalidDate,
  MaterialAlreadyLinked,
  MaterialNotFound,
  SuccessMessage,
} from "../../../utils/types"

export interface IScheduleFollowUpSessionUseCase {
  execute(
    args: ScheduleFollowUpSessionArgs,
  ): Promise<ScheduleFollowUpSessionResult>
}

export type ScheduleFollowUpSessionArgs = {
  cohortId: string
  endDate: Date
  material?: {
    deadline: Date
    materialId: string
  }
  startDate: Date
  title: string
}

export type ScheduleFollowUpSessionResult = Either<
  | CohortFinished
  | CohortNotFound
  | InvalidDate
  | MaterialAlreadyLinked
  | MaterialNotFound,
  SuccessMessage
>
