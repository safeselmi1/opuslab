import { Either } from "../../../utils/either"
import {
  CohortNotFound,
  EntityNotInPath,
  NotCohortInstructor,
  PathNotFound,
  QuizNotFound,
  SubQuizNotFound,
  UserNotFound,
} from "../../../utils/types"
import { ChoiceQuestionDTO } from "../../choice_question/config/choice-question.dto"

export type GetAffectedCohortQuizChoiceQuestionArgs = {
  choiceQuestionId: string
  cohortId: string
  instructorId: string
  quizId: string
}

export type GetAffectedCohortQuizChoiceQuestionResult = Either<
  | CohortNotFound
  | EntityNotInPath
  | NotCohortInstructor
  | PathNotFound
  | QuizNotFound
  | SubQuizNotFound
  | UserNotFound,
  ChoiceQuestionDTO
>

export interface IGetAffectedCohortQuizChoiceQuestionUseCase {
  execute(
    args: GetAffectedCohortQuizChoiceQuestionArgs,
  ): Promise<GetAffectedCohortQuizChoiceQuestionResult>
}
