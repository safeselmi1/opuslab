import { FollowUpSession } from "./follow-up-session.domain"

export interface IFollowUpSessionRepo {
  getById(followUpSessionId: string): Promise<FollowUpSession | null>
  listByCohortId(cohortId: string): Promise<Array<FollowUpSession>>
  save(followUpSession: FollowUpSession): Promise<void>
}
