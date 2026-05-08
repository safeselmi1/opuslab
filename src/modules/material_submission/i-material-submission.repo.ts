import { MaterialSubmission } from "./material-submission.domain"

export type GetMaterialSubmissionArgs = {
  cohortId: string
  materialId: string
  studentId: string
}

export interface IMaterialSubmissionRepo {
  get(args: GetMaterialSubmissionArgs): Promise<MaterialSubmission | null>
  list(args?: ListMaterialSubmissionArgs): Promise<Array<MaterialSubmission>>
  save(submission: MaterialSubmission): Promise<void>
}

export type ListMaterialSubmissionArgs = {
  cohortId?: string
  materialId?: string
  status?: "pending" | "submitted"
  studentId?: string
}
