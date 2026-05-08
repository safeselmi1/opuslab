import { Either } from "../../../utils/either"
import {
  MissingTranslation,
  SuccessMessage,
  SuperSkillNotFound,
  TextContent,
} from "../../../utils/types"

export interface IUpdateSuperSkillUseCase {
  execute(args: UpdateSuperSkillArgs): Promise<UpdateSuperSkillResult>
}

export type UpdateSuperSkillArgs = {
  contentFileURL?: Array<TextContent>
  defaultLanguage?: string
  description?: Array<TextContent>
  difficulty?: number
  label?: Array<TextContent>
  metaTags?: Array<Array<TextContent>>
  score?: number
  slug?: string
  superSkillId: string
}

export type UpdateSuperSkillResult = Either<
  MissingTranslation | SuperSkillNotFound,
  SuccessMessage
>
