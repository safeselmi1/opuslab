import { Either } from "../../../utils/either"
import { Position, SuccessMessage } from "../../../utils/types"

export type CreateCheckpointArgs = {
  contentFileURL: string
  defaultLanguage: string
  difficulty?: number
  label: string
  metaTags: Array<string>
  position: Position
  score?: number
  slug: string
}

export type CreateCheckpointResult = Either<never, SuccessMessage>

export interface ICreateCheckpointUseCase {
  execute(args: CreateCheckpointArgs): Promise<CreateCheckpointResult>
}
