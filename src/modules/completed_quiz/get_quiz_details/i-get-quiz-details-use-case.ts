import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  QuizNotFound,
  QuizNotStarted,
  UserNotFound,
} from "../../../utils/types"
import { QuizDTO } from "../../quiz/config/quiz.dto"

export type GetQuizArgs = {
  pathId: string
  quizId: string
  studentId: string
}

export type GetQuizResult = Either<
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | QuizNotFound
  | QuizNotStarted
  | UserNotFound,
  QuizDTO
>

export interface IGetQuizDetailsUseCase {
  execute(args: GetQuizArgs): Promise<GetQuizResult>
}
