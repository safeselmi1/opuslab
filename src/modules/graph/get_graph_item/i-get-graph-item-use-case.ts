import { Either } from "../../../utils/either"
import { GraphNotFound } from "../../../utils/types"
import { GraphDTO } from "../config/graph.dto"

export type GetGraphItemResult = Either<GraphNotFound, GraphDTO>

export interface IGetGraphItemUseCase {
  execute(graphId: string): Promise<GetGraphItemResult>
}
