import { Either } from "../../../utils/either"
import {
  CohortInstructorNotFound,
  CohortNotFound,
  SuccessMessage,
} from "../../../utils/types"

export type ExpelCohortInstructorArgs = {
  cohortId: string
  instructorId: string
}

export type ExpelCohortInstructorResult = Either<
  CohortInstructorNotFound | CohortNotFound,
  SuccessMessage
>

export interface IExpelCohortInstructorUseCase {
  execute(args: ExpelCohortInstructorArgs): Promise<ExpelCohortInstructorResult>
}
