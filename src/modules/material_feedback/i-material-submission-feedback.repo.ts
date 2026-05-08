import { MaterialSubmissionFeedback } from "./material-submission-feedback.domain"

export type GetMaterialSubmissionFeedbackArgs = {
  cohortId: string
  materialId: string
  studentId: string
}

export interface IMaterialSubmissionFeedbackRepo {
  get(
    args: GetMaterialSubmissionFeedbackArgs,
  ): Promise<MaterialSubmissionFeedback | null>
  save(materialSubmissionFeedback: MaterialSubmissionFeedback): Promise<void>
}
