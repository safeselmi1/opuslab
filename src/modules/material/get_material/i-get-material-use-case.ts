import { Either } from "../../../utils/either"
import { CohortNotFound, MaterialNotFound } from "../../../utils/types"
import { MaterialDTO } from "../config/material.dto"

export type GetMaterialArgs = {
  cohortId: string
  materialId: string
}

export type GetMaterialResult = Either<
  CohortNotFound | MaterialNotFound,
  MaterialDTO
>

export interface IGetMaterialUseCase {
  execute(args: GetMaterialArgs): Promise<GetMaterialResult>
}
