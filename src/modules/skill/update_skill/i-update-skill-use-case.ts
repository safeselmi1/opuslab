import { Either } from "../../../utils/either"
import {
  MissingTranslation,
  SkillNotFound,
  SuccessMessage,
  TextContent,
} from "../../../utils/types"

export interface IUpdateSkillUseCase {
  execute(args: UpdateSkillArgs): Promise<UpdateSkillResult>
}

export type UpdateSkillArgs = {
  contentFileURL?: Array<TextContent>
  defaultLanguage?: string
  difficulty?: number
  label?: Array<TextContent>
  metaTags?: Array<Array<TextContent>>
  score?: number
  skillId: string
  slug?: string
}

export type UpdateSkillResult = Either<
  MissingTranslation | SkillNotFound,
  SuccessMessage
>
