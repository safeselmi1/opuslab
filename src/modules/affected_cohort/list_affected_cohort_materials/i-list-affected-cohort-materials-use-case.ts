import { Either } from "../../../utils/either"
import { CohortNotFound, NotCohortInstructor } from "../../../utils/types"
import { MaterialDTO } from "../../material/config/material.dto"

export interface IListAffectedCohortMaterialsUseCase {
  execute(
    args: ListAffectedCohortMaterialsArgs,
  ): Promise<ListAffectedCohortMaterialsResult>
}

export type ListAffectedCohortMaterialsArgs = {
  cohortId: string
  instructorId: string
}

export type ListAffectedCohortMaterialsResult = Either<
  CohortNotFound | NotCohortInstructor,
  Array<MaterialDTO>
>
