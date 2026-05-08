import { Either } from "../../../utils/either"
import { PathNotEnrolled, UserNotFound } from "../../../utils/types"
import { Activity } from "../../activity/activity.domain"

export interface IListEnrolledPathActivitiesUseCase {
  execute(
    args: ListEnrolledPathActivitiesArgs,
  ): Promise<ListEnrolledPathActivitiesResult>
}

export type ListEnrolledPathActivitiesArgs = {
  endDate?: Date
  limit?: number
  page?: number
  pathId: string
  query?: string
  startDate?: Date
  studentId: string
}

export type ListEnrolledPathActivitiesResult = Either<
  PathNotEnrolled | UserNotFound,
  Array<Activity>
>
