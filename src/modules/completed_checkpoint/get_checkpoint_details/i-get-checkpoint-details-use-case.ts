import { Either } from "../../../utils/either"
import {
  CheckpointNotFound,
  CheckpointNotStarted,
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  UserNotFound,
} from "../../../utils/types"
import { CheckpointDTO } from "../../checkpoint/config/checkpoint.dto"

export type GetCheckpointArgs = {
  checkpointId: string
  pathId: string
  studentId: string
}

export type GetCheckpointResult = Either<
  | CheckpointNotFound
  | CheckpointNotStarted
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | UserNotFound,
  CheckpointDTO
>

export interface IGetCheckpointDetailsUseCase {
  execute(args: GetCheckpointArgs): Promise<GetCheckpointResult>
}
