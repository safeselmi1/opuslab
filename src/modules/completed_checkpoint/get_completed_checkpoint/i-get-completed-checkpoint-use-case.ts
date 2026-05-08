import { Either } from "../../../utils/either"
import {
  CheckpointNotFound,
  CheckpointNotStarted,
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
} from "../../../utils/types"
import { CompletedCheckpointDTO } from "../config/completed-checkpoint.dto"

export type GetCompletedCheckpointArgs = {
  checkpointId: string
  pathId: string
  studentId: string
}

export type GetCompletedCheckpointResult = Either<
  | CheckpointNotFound
  | CheckpointNotStarted
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound,
  CompletedCheckpointDTO
>

export interface IGetCompletedCheckpointUseCase {
  execute(
    args: GetCompletedCheckpointArgs,
  ): Promise<GetCompletedCheckpointResult>
}
