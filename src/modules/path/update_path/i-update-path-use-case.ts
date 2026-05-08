import { Category } from "../../../utils/constants"
import { Either } from "../../../utils/either"
import {
  MissingTranslation,
  PathNotFound,
  SuccessMessage,
  TextContent,
} from "../../../utils/types"

export interface IUpdatePathUseCase {
  execute(args: UpdatePathArgs): Promise<UpdatePathResult>
}

export type UpdatePathArgs = {
  category?: Category
  coverURL?: string
  defaultLanguage?: string
  description?: Array<TextContent>
  label?: Array<TextContent>
  metaTags?: Array<Array<TextContent>>
  pathId: string
  slug?: string
}

export type UpdatePathResult = Either<
  MissingTranslation | PathNotFound,
  SuccessMessage
>
