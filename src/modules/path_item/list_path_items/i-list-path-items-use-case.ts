import { Either } from "../../../utils/either"
import { PathNotFound } from "../../../utils/types"
import { PathItemDTO } from "../config/path-item.dto"

export interface IListPathItemsUseCase {
  execute(args: ListPathItemsArgs): Promise<ListPathItemResult>
}

export type ListPathItemResult = Either<PathNotFound, Array<PathItemDTO>>

export type ListPathItemsArgs = {
  entityType?: string
  pathId: string
}
