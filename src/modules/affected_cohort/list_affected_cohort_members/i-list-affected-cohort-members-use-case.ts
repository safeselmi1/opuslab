import { Either } from "../../../utils/either"
import { CohortNotFound, NotCohortInstructor } from "../../../utils/types"
import { CohortMemberDTO } from "../../cohort_member/config/cohort-member.dto"

export interface IListAffectedCohortMembersUseCase {
  execute(
    args: ListAffectedCohortMembersArgs,
  ): Promise<ListAffectedCohortMembers>
}

export type ListAffectedCohortMembers = Either<
  CohortNotFound | NotCohortInstructor,
  Array<CohortMemberDTO>
>

export type ListAffectedCohortMembersArgs = {
  cohortId: string
  instructorId: string
}
