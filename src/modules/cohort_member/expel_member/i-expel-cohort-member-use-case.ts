import { Either } from "../../../utils/either"
import {
  CohortMemberNotFound,
  CohortNotFound,
  SuccessMessage,
} from "../../../utils/types"

export type ExpelCohortMemberArgs = {
  cohortId: string
  studentId: string
}

export type ExpelCohortMemberResult = Either<
  CohortMemberNotFound | CohortNotFound,
  SuccessMessage
>

export interface IExpelCohortMemberUseCase {
  execute(args: ExpelCohortMemberArgs): Promise<ExpelCohortMemberResult>
}
