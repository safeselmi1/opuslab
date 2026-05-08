import { Either } from "../../../utils/either"
import {
  CheckpointNotFound,
  EntityNotInPath,
  FollowUpSessionPendingOrOngoing,
  PathItemAlreadyCompleted,
  PathNotEnrolled,
  PathNotFound,
  PreviousItemNotCompleted,
  SuccessMessage,
} from "../../../utils/types"

export interface IStartCheckpointUseCase {
  execute(args: StartCheckpointArgs): Promise<StartCheckpointResult>
}

export type StartCheckpointArgs = {
  checkpointId: string
  pathId: string
  studentId: string
}

export type StartCheckpointResult = Either<
  | CheckpointNotFound
  | EntityNotInPath
  | FollowUpSessionPendingOrOngoing
  | PathItemAlreadyCompleted
  | PathNotEnrolled
  | PathNotFound
  | PreviousItemNotCompleted,
  SuccessMessage
>
