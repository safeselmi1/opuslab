import { Either } from "../../../utils/either"
import {
  MissingTranslation,
  QuizNotFound,
  SuccessMessage,
  TextContent,
} from "../../../utils/types"

export interface IUpdateQuizUseCase {
  execute(args: UpdateQuizArgs): Promise<UpdateQuizResult>
}

export type UpdateQuizArgs = {
  defaultLanguage?: string
  label?: Array<TextContent>
  metaTags?: Array<Array<TextContent>>
  quizId: string
  slug?: string
}

export type UpdateQuizResult = Either<
  MissingTranslation | QuizNotFound,
  SuccessMessage
>
