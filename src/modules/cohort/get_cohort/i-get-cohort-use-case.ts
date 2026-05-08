import { Either } from "../../../utils/either"
import { CohortNotFound } from "../../../utils/types"
import { CohortDTO } from "../config/cohort.dto"

export type GetCohortDetailsResult = Either<CohortNotFound, CohortDTO>
export interface IGetCohortUseCase {
  execute(cohortId: string): Promise<GetCohortDetailsResult>
}
