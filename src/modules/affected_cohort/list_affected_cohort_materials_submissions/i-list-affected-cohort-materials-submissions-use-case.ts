import { Either } from "../../../utils/either"
import { CohortNotFound, NotCohortInstructor } from "../../../utils/types"
import { MaterialSubmissionDTO } from "../../material_submission/material-submission.dto"

export interface IListAffectedCohortMaterialsSubmissionsUseCase {
  execute(
    args: ListAffectedCohortMaterialSubmissionsArgs,
  ): Promise<ListAffectedCohortMaterialSubmissionsResult>
}

export type ListAffectedCohortMaterialSubmissionsArgs = {
  cohortId: string
  instructorId: string
  materialId?: string
  status?: "pending" | "submitted"
  studentId?: string
}

export type ListAffectedCohortMaterialSubmissionsResult = Either<
  CohortNotFound | NotCohortInstructor,
  Array<MaterialSubmissionDTO>
>
