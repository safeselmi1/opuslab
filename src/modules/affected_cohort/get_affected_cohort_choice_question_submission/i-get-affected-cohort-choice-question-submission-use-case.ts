import { Either } from "../../../utils/either"
import {
  CohortNotFound,
  EntityNotInPath,
  NotCohortInstructor,
  PathNotFound,
  QuizNotFound,
  SubQuizNotFound,
  SubQuizNotStarted,
} from "../../../utils/types"
import { CompletedChoiceQuestionDTO } from "../../completed_choice_question/config/completed-choice-question.dto"

export type GetAffectedCohortChoiceQuestionSubmissionArgs = {
  choiceQuestionId: string
  cohortId: string
  instructorId: string
  quizId: string
  studentId: string
}

export type GetAffectedCohortChoiceQuestionSubmissionResult = Either<
  | CohortNotFound
  | EntityNotInPath
  | NotCohortInstructor
  | PathNotFound
  | QuizNotFound
  | SubQuizNotFound
  | SubQuizNotStarted,
  CompletedChoiceQuestionDTO
>

export interface IGetAffectedCohortChoiceQuestionSubmissionUseCase {
  execute(
    args: GetAffectedCohortChoiceQuestionSubmissionArgs,
  ): Promise<GetAffectedCohortChoiceQuestionSubmissionResult>
}
