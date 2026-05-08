import { Either } from "../../../utils/either"
import {
  CohortMemberNotFound,
  CohortNotFound,
  MaterialNotFound,
  MaterialSubmissionFeedbackNotFound,
  NotCohortInstructor,
  SubmissionNotFound,
} from "../../../utils/types"
import { MaterialSubmissionFeedbackDTO } from "../../material_feedback/material-submission-feedback.dto"

export type GetAffectedCohortMaterialSubmissionFeedbackArgs = {
  cohortId: string
  instructorId: string
  materialId: string
  studentId: string
}

export type GetAffectedCohortMaterialSubmissionFeedbackResult = Either<
  | CohortMemberNotFound
  | CohortNotFound
  | MaterialNotFound
  | MaterialSubmissionFeedbackNotFound
  | NotCohortInstructor
  | SubmissionNotFound,
  MaterialSubmissionFeedbackDTO
>

export interface IGetAffectedCohortMaterialSubmissionFeedbackUseCase {
  execute(
    args: GetAffectedCohortMaterialSubmissionFeedbackArgs,
  ): Promise<GetAffectedCohortMaterialSubmissionFeedbackResult>
}
