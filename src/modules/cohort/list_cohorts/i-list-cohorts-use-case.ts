import { Either } from "../../../utils/either"
import { CohortDTO } from "../config/cohort.dto"

export interface IListCohortsUseCase {
  execute(args: ListCohortsArgs): Promise<ListCohortsResult>
}

export type ListCohortsArgs = {
  endDate?: Date
  instructorId?: string
  pathId?: string
  query?: string
  startDate?: Date
  status?: "finished" | "incoming" | "ongoing"
  studentId?: string
}

export type ListCohortsResult = Either<never, Array<CohortDTO>>
