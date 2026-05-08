import { Either } from "../../../utils/either"
import {
  CohortNotFound,
  EntityNotInPath,
  NotCohortInstructor,
  PathNotFound,
  QuizNotFound,
} from "../../../utils/types"
import { SubQuizMetadataDTO } from "../../sub_quiz_metadata/config/sub-quiz-metadata.dto"

export interface IListAffectedCohortQuizSubQuizzesUseCase {
  execute(
    args: ListAffectedCohortQuizSubQuizzesArgs,
  ): Promise<ListAffectedCohortQuizSubQuizzesResult>
}

export type ListAffectedCohortQuizSubQuizzesArgs = {
  cohortId: string
  instructorId: string
  quizId: string
}

export type ListAffectedCohortQuizSubQuizzesResult = Either<
  | CohortNotFound
  | EntityNotInPath
  | NotCohortInstructor
  | PathNotFound
  | QuizNotFound,
  Array<SubQuizMetadataDTO>
>
