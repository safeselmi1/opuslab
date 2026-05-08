import { Either } from "../../../utils/either"
import {
  CohortMemberNotFound,
  CohortNotFound,
  NotCohortInstructor,
  UserNotFound,
} from "../../../utils/types"
import { Activity } from "../../activity/activity.domain"

export interface IListAffectedCohortMemberActivitiesUseCase {
  execute(
    args: ListAffectedCohortMemberActivitiesArgs,
  ): Promise<ListAffectedCohortMemberActivitiesResult>
}

export type ListAffectedCohortMemberActivitiesArgs = {
  cohortId: string
  endDate?: Date
  instructorId: string
  limit?: number
  page?: number
  query?: string
  startDate?: Date
  studentId: string
}

export type ListAffectedCohortMemberActivitiesResult = Either<
  CohortMemberNotFound | CohortNotFound | NotCohortInstructor | UserNotFound,
  Array<Activity>
>
