import { CohortMember } from "./cohort-member.domain"

export type GetCohortMembersArgs = {
  cohortId: string
  studentId: string
}

export interface ICohortMemberRepo {
  get(args: GetCohortMembersArgs): Promise<CohortMember | null>
  listByCohortId(cohortId: string): Promise<Array<CohortMember>>
  save(cohortMember: CohortMember): Promise<void>
}
