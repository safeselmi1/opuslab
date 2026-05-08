import { Either } from "../../../utils/either"
import {
  AlreadyCohortInstructor,
  CohortFinished,
  CohortNotFound,
  NotAnInstructor,
  SuccessMessage,
  UserNotFound,
} from "../../../utils/types"

export type AddCohortInstructorArgs = {
  cohortId: string
  instructorId: string
}

export type AddCohortInstructorResult = Either<
  | AlreadyCohortInstructor
  | CohortFinished
  | CohortNotFound
  | NotAnInstructor
  | UserNotFound,
  SuccessMessage
>

export interface IAddCohortInstructorUseCase {
  execute(args: AddCohortInstructorArgs): Promise<AddCohortInstructorResult>
}
