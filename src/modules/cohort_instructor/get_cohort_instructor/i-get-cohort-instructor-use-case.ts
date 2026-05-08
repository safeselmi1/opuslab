import { Either } from "../../../utils/either"
import { CohortInstructorNotFound, CohortNotFound } from "../../../utils/types"
import { CohortInstructorDTO } from "../config/cohort-instructor.dto"

export type GetCohortInstructorArgs = {
  cohortId: string
  instructorId: string
}

export type GetCohortInstructorResult = Either<
  CohortInstructorNotFound | CohortNotFound,
  CohortInstructorDTO
>

export interface IGetCohortInstructorUseCase {
  execute(args: GetCohortInstructorArgs): Promise<GetCohortInstructorResult>
}
