import { Either } from "../../../utils/either"
import {
  CohortNotFound,
  MaterialNotFound,
  NotCohortInstructor,
} from "../../../utils/types"
import { MaterialDTO } from "../../material/config/material.dto"

export type GetAffectedCohortMaterialArgs = {
  cohortId: string
  instructorId: string
  materialId: string
}

export type GetAffectedCohortMaterialResult = Either<
  CohortNotFound | MaterialNotFound | NotCohortInstructor,
  MaterialDTO
>

export interface IGetAffectedCohortMaterialUseCase {
  execute(
    args: GetAffectedCohortMaterialArgs,
  ): Promise<GetAffectedCohortMaterialResult>
}
