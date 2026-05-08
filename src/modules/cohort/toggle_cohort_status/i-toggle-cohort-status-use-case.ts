import { Either } from "../../../utils/either"
import { CohortNotFound, SuccessMessage } from "../../../utils/types"

export interface IToggleCohortStatusUseCase {
  execute(cohortId: string): Promise<ToggleCohortStatusResult>
}

export type ToggleCohortStatusResult = Either<CohortNotFound, SuccessMessage>
