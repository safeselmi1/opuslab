import { Either } from "../../../utils/either"
import { PathNotFound } from "../../../utils/types"
import { PathDTO } from "../config/path.dto"

export type GetPathResult = Either<PathNotFound, PathDTO>

export interface IGetPathUseCase {
  execute(pathId: string): Promise<GetPathResult>
}
