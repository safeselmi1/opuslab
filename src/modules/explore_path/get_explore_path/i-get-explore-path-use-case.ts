import { Either } from "../../../utils/either"
import { PathNotFound } from "../../../utils/types"
import { PathDTO } from "../../path/config/path.dto"

export type GetExplorePathResult = Either<PathNotFound, PathDTO>

export interface IGetExplorePathUseCase {
  execute(pathId: string): Promise<GetExplorePathResult>
}
