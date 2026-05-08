import { HttpStatus } from "@nestjs/common"

import { Either } from "../../../utils/either"
import {
  CohortFinished,
  CohortNotFound,
  PathNotFound,
  SuccessMessage,
  UserNotFound,
} from "../../../utils/types"

export interface IUpdateCohortUseCase {
  execute(args: UpdateCohortArgs): Promise<UpdateCohortResult>
}

export type UpdateCohortArgs = {
  cohortId: string
  name?: string
  pathId?: string
  startDate?: Date
}

export type UpdateCohortResult = Either<
  CohortFinished | CohortNotFound | PathNotFound,
  SuccessMessage
>
