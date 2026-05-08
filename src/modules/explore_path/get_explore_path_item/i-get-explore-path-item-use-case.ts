import { Either } from "../../../utils/either"
import { PathItemNotFound, PathNotFound } from "../../../utils/types"
import { PathItemDTO } from "../../path_item/config/path-item.dto"

export type GetExplorePathItemArgs = {
  pathId: string
  pathItemId: string
}

export type GetExplorePathItemResult = Either<
  PathItemNotFound | PathNotFound,
  PathItemDTO
>

export interface IGetExplorePathItemUseCase {
  execute(args: GetExplorePathItemArgs): Promise<GetExplorePathItemResult>
}
