import { Either } from "../../../utils/either"
import {
  CheckpointNotFound,
  CohortNotFound,
  MaterialNotFound,
  NotCohortInstructor,
  UserNotFound,
} from "../../../utils/types"
import { CheckpointDTO } from "../../checkpoint/config/checkpoint.dto"

export type GetAffectedCohortMaterialDetailsArgs = {
  cohortId: string
  instructorId: string
  materialId: string
}

export type GetAffectedCohortMaterialDetailsResult = Either<
  | CheckpointNotFound
  | CohortNotFound
  | MaterialNotFound
  | NotCohortInstructor
  | UserNotFound,
  CheckpointDTO
>

export interface IGetAffectedCohortMaterialDetailsUseCase {
  execute(
    args: GetAffectedCohortMaterialDetailsArgs,
  ): Promise<GetAffectedCohortMaterialDetailsResult>
}
