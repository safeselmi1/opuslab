import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  QuizNotFound,
  QuizNotStarted,
} from "../../../utils/types"
import { CompletedSubQuizDTO } from "../config/completed-sub-quiz.dto"

export interface IListCompletedSubQuizzesUseCase {
  execute(
    args: ListCompletedSubQuizzesArgs,
  ): Promise<ListCompletedSubQuizzesResult>
}

export type ListCompletedSubQuizzesArgs = {
  pathId: string
  quizId: string
  studentId: string
}

export type ListCompletedSubQuizzesResult = Either<
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | QuizNotFound
  | QuizNotStarted,
  Array<CompletedSubQuizDTO>
>
