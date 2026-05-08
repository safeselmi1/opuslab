import { Either } from "../../../utils/either"
import { CohortInstructorDTO } from "../../cohort_instructor/config/cohort-instructor.dto"

export interface IListAffectedCohortsUseCase {
  execute(instructorId: string): Promise<ListAffectedCohortsResult>
}

export type ListAffectedCohortsResult = Either<
  never,
  Array<CohortInstructorDTO>
>
