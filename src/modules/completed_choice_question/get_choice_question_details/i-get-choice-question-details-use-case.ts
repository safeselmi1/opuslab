import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  QuizNotFound,
  QuizNotStarted,
  SubQuizNotFound,
  UserNotFound,
} from "../../../utils/types"
import { ChoiceQuestionDTO } from "../../choice_question/config/choice-question.dto"

export type GetChoiceQuestionDetailsArgs = {
  pathId: string
  questionId: string
  quizId: string
  studentId: string
}

export type GetChoiceQuestionDetailsResult = Either<
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | QuizNotFound
  | QuizNotStarted
  | SubQuizNotFound
  | UserNotFound,
  PartialChoiceQuestion
>

export interface IGetChoiceQuestionDetailsUseCase {
  execute(
    args: GetChoiceQuestionDetailsArgs,
  ): Promise<GetChoiceQuestionDetailsResult>
}

type PartialChoiceQuestion = {
  [key in keyof Pick<ChoiceQuestionDTO, PartialKeys>]:
    | ChoiceQuestionDTO[key]
    | undefined
} & Omit<ChoiceQuestionDTO, PartialKeys>

type PartialKeys =
  | "correctAnswerFeedback"
  | "correctOptions"
  | "hints"
  | "wrongAnswerFeedback"
