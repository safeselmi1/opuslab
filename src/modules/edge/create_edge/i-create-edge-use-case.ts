import { Either } from "../../../utils/either"
import { GraphNotFound, SuccessMessage } from "../../../utils/types"

export type CreateEdgeArgs = {
  source: string
  target: string
}

// TODO: handle edge already created
export type CreateEdgeResult = Either<GraphNotFound, SuccessMessage>

export interface ICreateEdgeUseCase {
  execute(args: CreateEdgeArgs): Promise<CreateEdgeResult>
}
