import { Either } from "../../../utils/either"
import { PathItemNotFound } from "../../../utils/types"
import { PathItemDTO } from "../config/path-item.dto"

export type GetPathItemResult = Either<PathItemNotFound, PathItemDTO>

export interface IGetPathItemUseCase {
  execute(pathItemId: string): Promise<GetPathItemResult>
}
