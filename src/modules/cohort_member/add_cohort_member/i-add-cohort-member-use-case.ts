import { HttpStatus } from "@nestjs/common"

import { Either } from "../../../utils/either"
import {
  AlreadyCohortMember,
  CohortFinished,
  CohortNotFound,
  NotStudent,
  SuccessMessage,
  UserNotFound,
} from "../../../utils/types"

export type AddCohortMemberArgs = {
  cohortId: string
  studentId: string
}

export type AddCohortMemberResult = Either<
  | AlreadyCohortMember
  | CohortFinished
  | CohortNotFound
  | CohortPathAssociatedWithActiveCohort
  | NotStudent
  | UserNotFound,
  SuccessMessage
>

export interface IAddCohortMemberUseCase {
  execute(args: AddCohortMemberArgs): Promise<AddCohortMemberResult>
}

type CohortPathAssociatedWithActiveCohort = {
  code: "cohort_path_associated_with_active_cohort"
  message: string
  status: HttpStatus.BAD_REQUEST
}
