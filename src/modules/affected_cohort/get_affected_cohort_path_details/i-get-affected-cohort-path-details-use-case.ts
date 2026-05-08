import { Either } from "../../../utils/either"
import {
  CohortNotFound,
  NotCohortInstructor,
  PathNotFound,
  UserNotFound,
} from "../../../utils/types"
import { PathDTO } from "../../path/config/path.dto"

export type GetAffectedCohortPathDetailsArgs = {
  cohortId: string
  instructorId: string
}

export type GetAffectedCohortPathDetailsResult = Either<
  CohortNotFound | NotCohortInstructor | PathNotFound | UserNotFound,
  PathDTO
>

export interface IGetAffectedCohortPathDetailsUseCase {
  execute(
    args: GetAffectedCohortPathDetailsArgs,
  ): Promise<GetAffectedCohortPathDetailsResult>
}
