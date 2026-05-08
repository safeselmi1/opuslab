import { CompletedCheckpointFeedback } from "./completed-checkpoint-feedback.domain"

export type GetCompletedCheckpointFeedbackArgs = {
  checkpointId: string
  pathId: string
  studentId: string
}

export interface ICompletedCheckpointFeedbackRepo {
  get(
    args: GetCompletedCheckpointFeedbackArgs,
  ): Promise<CompletedCheckpointFeedback | null>
  save(args: CompletedCheckpointFeedback): Promise<void>
}
