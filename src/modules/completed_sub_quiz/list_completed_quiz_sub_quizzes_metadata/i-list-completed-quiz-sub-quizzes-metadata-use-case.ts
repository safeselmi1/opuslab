import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  QuizNotFound,
  QuizNotStarted,
  UserNotFound,
} from "../../../utils/types"
import { SubQuizMetadataDTO } from "../../sub_quiz_metadata/config/sub-quiz-metadata.dto"

export interface IListCompletedQuizSubQuizzesMetadataUseCase {
  execute(
    args: ListSubQuizzesMetadataArgs,
  ): Promise<ListSubQuizzesMetadataResult>
}

export type ListSubQuizzesMetadataArgs = {
  pathId: string
  quizId: string
  studentId: string
}
export type ListSubQuizzesMetadataResult = Either<
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | QuizNotFound
  | QuizNotStarted
  | UserNotFound,
  Array<SubQuizMetadataDTO>
>
