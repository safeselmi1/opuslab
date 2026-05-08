import { Either } from "../../../utils/either"
import { CheckpointNotFound } from "../../../utils/types"
import { CheckpointDTO } from "../config/checkpoint.dto"

export type GetCheckpointResult = Either<CheckpointNotFound, CheckpointDTO>

export interface IGetCheckpointUseCase {
  execute(checkpointId: string): Promise<GetCheckpointResult>
}
