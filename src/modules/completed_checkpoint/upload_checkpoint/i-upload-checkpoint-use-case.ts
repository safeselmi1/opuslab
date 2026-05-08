import { Either } from "../../../utils/either"
import {
  CheckpointIsRated,
  CheckpointNotStarted,
  SuccessMessage,
} from "../../../utils/types"

export interface IUploadCheckpointUseCase {
  execute(args: UploadCheckpointArgs): Promise<UploadCheckpointResult>
}

export type UploadCheckpointArgs = {
  checkpointId: string
  pathId: string
  studentId: string
  submission: Array<string>
}

export type UploadCheckpointResult = Either<
  CheckpointIsRated | CheckpointNotStarted,
  SuccessMessage
>
