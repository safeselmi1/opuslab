import { Either } from "../../../utils/either"
import {
  CohortNotFound,
  EntityNotInPath,
  NotCohortInstructor,
  PathNotFound,
  QuizNotFound,
  UserNotFound,
} from "../../../utils/types"
import { QuizDTO } from "../../quiz/config/quiz.dto"

export type GetAffectedCohortPathQuizDetailsArgs = {
  cohortId: string
  instructorId: string
  quizId: string
}

export type GetAffectedCohortPathQuizDetailsResult = Either<
  | CohortNotFound
  | EntityNotInPath
  | NotCohortInstructor
  | PathNotFound
  | QuizNotFound
  | UserNotFound,
  QuizDTO
>

export interface IGetAffectedCohortPathQuizDetailsUseCase {
  execute(
    args: GetAffectedCohortPathQuizDetailsArgs,
  ): Promise<GetAffectedCohortPathQuizDetailsResult>
}
