import { Either } from "../../../utils/either"
import { EdgeNotFound, SuccessMessage } from "../../../utils/types"

export type DeleteEdgeArgs = {
  source: string
  target: string
}

export type DeleteEdgeResult = Either<EdgeNotFound, SuccessMessage>

export interface IDeleteEdgeUseCase {
  execute(args: DeleteEdgeArgs): Promise<DeleteEdgeResult>
}
