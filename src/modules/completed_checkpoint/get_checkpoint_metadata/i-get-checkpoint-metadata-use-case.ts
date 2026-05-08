import { Either } from "../../../utils/either"
import { CheckpointNotFound, UserNotFound } from "../../../utils/types"
import { CheckpointDTO } from "../../checkpoint/config/checkpoint.dto"

export type GetCheckpointMetadataArgs = {
  checkpointId: string
  studentId: string
}

export type GetCheckpointMetadataResult = Either<
  CheckpointNotFound | UserNotFound,
  CheckpointMetadata
>

export interface IGetCheckpointMetadataUseCase {
  execute(args: GetCheckpointMetadataArgs): Promise<GetCheckpointMetadataResult>
}

type CheckpointMetadata = Omit<CheckpointDTO, "contentFileURL">
