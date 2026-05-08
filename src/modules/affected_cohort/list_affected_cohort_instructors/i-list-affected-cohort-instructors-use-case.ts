import { Either } from "../../../utils/either"
import { CohortNotFound, NotCohortInstructor } from "../../../utils/types"
import { CohortInstructorDTO } from "../../cohort_instructor/config/cohort-instructor.dto"

export interface IListAffectedCohortInstructorsUseCase {
  execute(
    args: ListAffectedCohortInstructorsArgs,
  ): Promise<ListAffectedCohortInstructorsResult>
}

export type ListAffectedCohortInstructorsArgs = {
  cohortId: string
  instructorId: string
}

export type ListAffectedCohortInstructorsResult = Either<
  CohortNotFound | NotCohortInstructor,
  Array<CohortInstructorDTO>
>
