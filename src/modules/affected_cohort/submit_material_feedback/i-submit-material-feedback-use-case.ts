import { HttpStatus } from "@nestjs/common"

import { Either } from "../../../utils/either"
import {
  CohortMemberNotFound,
  CohortNotFound,
  MaterialNotFound,
  NotCohortInstructor,
  SubmissionNotFound,
  SuccessMessage,
} from "../../../utils/types"

export interface ISubmitMaterialFeedbackUseCase {
  execute(
    args: SubmitMaterialFeedbackArgs,
  ): Promise<SubmitMaterialFeedbackResult>
}

export type SubmitMaterialFeedbackArgs = {
  cohortId: string
  feedback: Array<string>
  instructorId: string
  materialId: string
  score: number
  studentId: string
  survey: Array<[string, number]>
}

export type SubmitMaterialFeedbackResult = Either<
  // TODO: the instructor can update the material feedback. Handle this case.
  | AlreadySubmittedMaterialFeedback
  | CohortMemberNotFound
  | CohortNotFound
  | MaterialNotFound
  | NotCohortInstructor
  | SubmissionNotFound,
  SuccessMessage
>

type AlreadySubmittedMaterialFeedback = {
  code: "already_submitted_material_feedback"
  message: string
  status: HttpStatus.CONFLICT
}
