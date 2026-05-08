import { Either } from "../../../utils/either"
import {
  CohortNotFound,
  NotCohortInstructor,
  PathNotFound,
  UserNotFound,
} from "../../../utils/types"
import { PathItemDTO } from "../../path_item/config/path-item.dto"

export interface IListAffectedCohortPathItemsUseCase {
  execute(
    args: ListAffectedCohortPathItemsArgs,
  ): Promise<ListAffectedCohortPathItemsResult>
}

export type ListAffectedCohortPathItemsArgs = {
  cohortId: string
  entityType?: string
  instructorId: string
}

export type ListAffectedCohortPathItemsResult = Either<
  CohortNotFound | NotCohortInstructor | PathNotFound | UserNotFound,
  Array<PathItemDTO>
>
