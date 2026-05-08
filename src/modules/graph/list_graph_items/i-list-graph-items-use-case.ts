import { Either } from "../../../utils/either"
import { TEntity } from "../config/graph.domain"
import { GraphDTO } from "../config/graph.dto"

export interface IListGraphItemsUseCase {
  execute(args: ListGraphItemsArgs): Promise<ListGraphItemsResult>
}

export type ListGraphItemsArgs = {
  entityType?: TEntity
  neighborsOf?: string
}

export type ListGraphItemsResult = Either<never, Array<GraphDTO>>
