import { Either } from "../../../utils/either"
import {
  CohortMemberNotFound,
  CohortNotFound,
  NotCohortInstructor,
} from "../../../utils/types"
import { CohortMemberDTO } from "../../cohort_member/config/cohort-member.dto"

export type GetCohortMemberArgs = {
  cohortId: string
  instructorId: string
  studentId: string
}

export type GetCohortMemberResult = Either<
  CohortMemberNotFound | CohortNotFound | NotCohortInstructor,
  CohortMemberDTO
>

export interface IGetAffectedCohortMemberUseCase {
  execute(args: GetCohortMemberArgs): Promise<GetCohortMemberResult>
}
