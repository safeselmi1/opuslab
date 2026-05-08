import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  QuizNotFound,
  QuizNotStarted,
  SubQuizNotFound,
  SubQuizNotStarted,
} from "../../../utils/types"
import { CompletedChoiceQuestionDTO } from "../config/completed-choice-question.dto"

export type GetCompletedChoiceQuestionArgs = {
  pathId: string
  questionId: string
  quizId: string
  studentId: string
}

export type GetCompletedChoiceQuestionResult = Either<
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | QuizNotFound
  | QuizNotStarted
  | SubQuizNotFound
  | SubQuizNotStarted,
  CompletedChoiceQuestionDTO
>

export interface IGetCompletedChoiceQuestionUseCase {
  execute(
    args: GetCompletedChoiceQuestionArgs,
  ): Promise<GetCompletedChoiceQuestionResult>
}
