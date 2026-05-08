import { Either } from "../../../utils/either"
import {
  CheckpointNotFound,
  MissingTranslation,
  SuccessMessage,
  TextContent,
} from "../../../utils/types"

export interface IUpdateCheckpointUseCase {
  execute(args: UpdateCheckpointArgs): Promise<UpdateCheckpointResult>
}

export type UpdateCheckpointArgs = {
  checkpointId: string
  contentFileURL?: Array<TextContent>
  defaultLanguage?: string
  difficulty?: number
  label?: Array<TextContent>
  metaTags?: Array<Array<TextContent>>
  score?: number
  slug?: string
}

export type UpdateCheckpointResult = Either<
  CheckpointNotFound | MissingTranslation,
  SuccessMessage
>
