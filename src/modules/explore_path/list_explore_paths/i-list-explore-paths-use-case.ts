import { Category } from "../../../utils/constants"
import { Either } from "../../../utils/either"
import { PathDTO } from "../../path/config/path.dto"

export interface IListExplorePathsUseCase {
  execute(args: ListExplorePathsArgs): Promise<ListExplorePathsResult>
}
export type ListExplorePathsArgs = { category?: Category }
export type ListExplorePathsResult = Either<never, Array<PathDTO>>
