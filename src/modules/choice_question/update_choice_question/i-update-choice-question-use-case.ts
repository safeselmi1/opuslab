import { Either } from "../../../utils/either"
import {
  Hint,
  MissingTranslation,
  SubQuizNotFound,
  SuccessMessage,
  TextContent,
} from "../../../utils/types"

export interface IUpdateChoiceQuestionUseCase {
  execute(args: UpdateChoiceQuestionArgs): Promise<UpdateChoiceQuestionResult>
}

export type UpdateChoiceQuestionArgs = {
  correctAnswerFeedback?: Array<TextContent>
  correctOptions?: Array<number>
  defaultLanguage?: string
  difficulty?: number
  estimatedTime?: number
  headline?: Array<TextContent>
  hints?: Array<Hint>
  metaTags?: Array<Array<TextContent>>
  options?: Array<Array<TextContent>>
  questionId: string
  score?: number
  wrongAnswerFeedback?: Array<TextContent>
}

export type UpdateChoiceQuestionResult = Either<
  MissingTranslation | SubQuizNotFound,
  SuccessMessage
>
