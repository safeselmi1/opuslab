import { Either } from "../../../utils/either"
import { CohortNotFound } from "../../../utils/types"
import { FollowUpSessionDTO } from "../config/follow-up-session.dto"

export interface IListFollowUpSessionsUseCase {
  execute(cohortId: string): Promise<ListFollowUpSessionsResult>
}

export type ListFollowUpSessionsResult = Either<
  CohortNotFound,
  Array<FollowUpSessionDTO>
>
