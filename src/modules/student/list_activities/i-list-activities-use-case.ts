import { Either } from "../../../utils/either"
import { UserNotFound } from "../../../utils/types"
import { Activity } from "../../activity/activity.domain"

export interface IListActivitiesUseCase {
  execute(args: ListActivitiesArgs): Promise<ListActivitiesResult>
}

export type ListActivitiesArgs = {
  endDate?: Date
  limit?: number
  page?: number
  query?: string
  startDate?: Date
  studentId: string
}

export type ListActivitiesResult = Either<UserNotFound, Array<Activity>>
