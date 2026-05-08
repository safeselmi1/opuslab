import { Either } from "../../../utils/either"
import { QuizNotFound } from "../../../utils/types"
import { QuizDTO } from "../config/quiz.dto"

export type GetQuizResult = Either<QuizNotFound, QuizDTO>

export interface IGetQuizUseCase {
  execute(quizId: string): Promise<GetQuizResult>
}
