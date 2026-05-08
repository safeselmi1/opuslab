import { Either } from "../../../utils/either"
import { CohortNotFound, NotCohortInstructor } from "../../../utils/types"
import { CohortInstructorDTO } from "../../cohort_instructor/config/cohort-instructor.dto"

export type GetAffectedCohortArgs = {
  cohortId: string
  instructorId: string
}
export type GetAffectedCohortResult = Either<
  CohortNotFound | NotCohortInstructor,
  CohortInstructorDTO
>
export interface IGetAffectedCohortUseCase {
  execute(args: GetAffectedCohortArgs): Promise<GetAffectedCohortResult>
}
