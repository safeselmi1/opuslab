import { Either } from "../../../utils/either"
import { CohortNotFound, NotCohortInstructor } from "../../../utils/types"
import { CohortDTO } from "../../cohort/config/cohort.dto"

export type GetAffectedCohortDetailsArgs = {
  cohortId: string
  instructorId: string
}

export type GetAffectedCohortDetailsResult = Either<
  CohortNotFound | NotCohortInstructor,
  CohortDTO
>

export interface IGetAffectedCohortDetailsUseCase {
  execute(
    args: GetAffectedCohortDetailsArgs,
  ): Promise<GetAffectedCohortDetailsResult>
}
