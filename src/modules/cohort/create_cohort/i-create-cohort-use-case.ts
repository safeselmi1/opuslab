import { Either } from "../../../utils/either"
import {
  InvalidDate,
  PathNotFound,
  SuccessMessage,
  UserNotFound,
} from "../../../utils/types"

export type CreateCohortArgs = {
  name: string
  pathId: string
  startDate: Date
}

export type CreateCohortResult = Either<PathNotFound, SuccessMessage>
export interface ICreateCohortUseCase {
  execute(args: CreateCohortArgs): Promise<CreateCohortResult>
}
