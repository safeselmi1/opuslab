import { Either } from "../../../utils/either"
import {
  CohortNotFound,
  CohortStatusNotIncoming,
  SuccessMessage,
} from "../../../utils/types"

export type DeleteCohortResult = Either<
  CohortNotFound | CohortStatusNotIncoming,
  SuccessMessage
>
export interface IDeleteCohortUseCase {
  execute(cohortId: string): Promise<DeleteCohortResult>
}
