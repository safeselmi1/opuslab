import { Either } from "../../../utils/either"
import { CohortNotFound } from "../../../utils/types"
import { CohortMemberDTO } from "../config/cohort-member.dto"

export interface IListCohortMembersUseCase {
  execute(cohortId: string): Promise<ListCohortMembersResult>
}

export type ListCohortMembersResult = Either<
  CohortNotFound,
  Array<CohortMemberDTO>
>
