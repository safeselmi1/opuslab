import { Either } from "../../../utils/either"
import { CohortNotFound, NotCohortInstructor } from "../../../utils/types"
import { FollowUpSessionDTO } from "../../follow-up_session/config/follow-up-session.dto"

export interface IListAffectedCohortFollowUpSessionsUseCase {
  execute(
    args: ListAffectedCohortFollowUpSessionsArgs,
  ): Promise<ListAffectedCohortFollowUpSessionsResult>
}

export type ListAffectedCohortFollowUpSessionsArgs = {
  cohortId: string
  instructorId: string
}

export type ListAffectedCohortFollowUpSessionsResult = Either<
  CohortNotFound | NotCohortInstructor,
  Array<FollowUpSessionDTO>
>
