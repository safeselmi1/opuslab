import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  QuizNotFound,
  QuizNotStarted,
} from "../../../utils/types"
import { CompletedQuizDTO } from "../config/completed-quiz.dto"

export type GetCompletedQuizArgs = {
  pathId: string
  quizId: string
  studentId: string
}

export type GetCompletedQuizResult = Either<
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | QuizNotFound
  | QuizNotStarted,
  CompletedQuizDTO
>

export interface IGetCompletedQuizUseCase {
  execute(args: GetCompletedQuizArgs): Promise<GetCompletedQuizResult>
}
