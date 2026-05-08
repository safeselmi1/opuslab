import { Either } from "../../../utils/either"
import { GraphNotFound, Position, SuccessMessage } from "../../../utils/types"

export interface IUpdateGraphItemPositionUseCase {
  execute(
    args: UpdateGraphItemPositionArgs,
  ): Promise<UpdateGraphItemPositionResult>
}

export type UpdateGraphItemPositionArgs = { graphId: string } & Position
export type UpdateGraphItemPositionResult = Either<
  GraphNotFound,
  SuccessMessage
>
