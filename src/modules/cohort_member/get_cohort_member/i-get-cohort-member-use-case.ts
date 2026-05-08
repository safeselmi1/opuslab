import { Either } from "../../../utils/either"
import { CohortMemberNotFound, CohortNotFound } from "../../../utils/types"
import { CohortMemberDTO } from "../config/cohort-member.dto"

export type GetCohortMemberArgs = {
  cohortId: string
  studentId: string
}

export type GetCohortMemberResult = Either<
  CohortMemberNotFound | CohortNotFound,
  CohortMemberDTO
>

export interface IGetCohortMemberUseCase {
  execute(args: GetCohortMemberArgs): Promise<GetCohortMemberResult>
}
