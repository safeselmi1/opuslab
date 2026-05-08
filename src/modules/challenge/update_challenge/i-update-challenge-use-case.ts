import { Category } from "../../../utils/constants"
import { Either } from "../../../utils/either"
import {
  ChallengeNotFound,
  MissingTranslation,
  SuccessMessage,
  TextContent,
} from "../../../utils/types"

export interface IUpdateChallengeUseCase {
  execute(args: UpdateChallengeArgs): Promise<UpdateChallengeResult>
}

export type UpdateChallengeArgs = {
  category?: Category
  challengeId: string
  contentFileURL?: Array<TextContent>
  coverURL?: string
  defaultLanguage?: string
  description?: Array<TextContent>
  difficulty?: number
  label?: Array<TextContent>
  metaTags?: Array<Array<TextContent>>
  requiredScore?: number
  score?: number
  slug?: string
}

export type UpdateChallengeResult = Either<
  ChallengeNotFound | MissingTranslation,
  SuccessMessage
>
