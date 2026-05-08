import { Either } from "../../../utils/either"
import { CohortNotFound } from "../../../utils/types"
import { CohortInstructorDTO } from "../config/cohort-instructor.dto"

export interface IListCohortInstructorsUseCase {
  execute(cohortId: string): Promise<ListCohortInstructorsResult>
}

export type ListCohortInstructorsResult = Either<
  CohortNotFound,
  Array<CohortInstructorDTO>
>
