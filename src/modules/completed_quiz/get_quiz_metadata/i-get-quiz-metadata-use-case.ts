import { Either } from "../../../utils/either"
import { QuizNotFound, UserNotFound } from "../../../utils/types"
import { QuizDTO } from "../../quiz/config/quiz.dto"

export type GetQuizMetadataArgs = {
  quizId: string
  studentId: string
}

export type GetQuizMetadataResult = Either<
  QuizNotFound | UserNotFound,
  QuizMetadata
>

export interface IGetQuizMetadataUseCase {
  execute(args: GetQuizMetadataArgs): Promise<GetQuizMetadataResult>
}

type QuizMetadata = QuizDTO
