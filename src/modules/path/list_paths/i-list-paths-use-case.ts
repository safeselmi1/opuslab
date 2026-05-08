import { Category } from "../../../utils/constants"
import { Either } from "../../../utils/either"
import { PathDTO } from "../config/path.dto"

export interface IListPathsUseCase {
  execute(args: ListPathsArgs): Promise<ListPathsResult>
}

export type ListPathsArgs = {
  category?: Category
}

export type ListPathsResult = Either<never, Array<PathDTO>>
