import { Either } from "../../../utils/either"
import {
  CohortMemberNotFound,
  CohortNotFound,
  MaterialNotFound,
  NotCohortInstructor,
  SubmissionNotFound,
} from "../../../utils/types"
import { MaterialSubmissionDTO } from "../../material_submission/material-submission.dto"

export type GetAffectedCohortStudentMaterialSubmissionArgs = {
  cohortId: string
  instructorId: string
  materialId: string
  studentId: string
}

export type GetAffectedCohortStudentMaterialSubmissionResult = Either<
  | CohortMemberNotFound
  | CohortNotFound
  | MaterialNotFound
  | NotCohortInstructor
  | SubmissionNotFound,
  MaterialSubmissionDTO
>

export interface IGetAffectedCohortStudentMaterialSubmissionUseCase {
  execute(
    args: GetAffectedCohortStudentMaterialSubmissionArgs,
  ): Promise<GetAffectedCohortStudentMaterialSubmissionResult>
}
