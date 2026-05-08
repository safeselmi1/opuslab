import { HttpStatus } from "@nestjs/common"

import { Either } from "../../../utils/either"
import {
  CheckpointNotFound,
  CheckpointNotStarted,
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
} from "../../../utils/types"
import { CompletedCheckpointFeedbackDTO } from "../config/completed-checkpoint-feedback.dto"

export type GetCompletedCheckpointFeedbackArgs = {
  checkpointId: string
  pathId: string
  studentId: string
}

export type GetCompletedCheckpointFeedbackResult = Either<
  | CheckpointEvaluationNotAvailable
  | CheckpointNotFound
  | CheckpointNotStarted
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound,
  CompletedCheckpointFeedbackDTO
>

export interface IGetCompletedCheckpointFeedbackUseCase {
  execute(
    args: GetCompletedCheckpointFeedbackArgs,
  ): Promise<GetCompletedCheckpointFeedbackResult>
}

type CheckpointEvaluationNotAvailable = {
  code: "checkpoint_evaluation_not_available"
  message: string
  status: HttpStatus.NOT_FOUND
}
