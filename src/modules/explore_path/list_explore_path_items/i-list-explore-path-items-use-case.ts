import { Either } from "../../../utils/either"
import { PathNotFound } from "../../../utils/types"
import { TEntity } from "../../graph/config/graph.domain"
import { PathItemDTO } from "../../path_item/config/path-item.dto"

export interface IListExplorePathItemsUseCase {
  execute(args: ListExplorePathItemsArgs): Promise<ListExplorePathItemsResult>
}

export type ListExplorePathItemsArgs = {
  entityType?: TEntity
  pathId: string
}

export type ListExplorePathItemsResult = Either<
  PathNotFound,
  Array<PathItemDTO>
>
