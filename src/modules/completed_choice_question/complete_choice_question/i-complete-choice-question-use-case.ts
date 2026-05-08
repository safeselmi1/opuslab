import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  QuizNotFound,
  QuizNotStarted,
  SubQuizAnswered,
  SubQuizNotFound,
} from "../../../utils/types"

export type CompleteChoiceQuestionArgs = {
  passedTime: number
  pathId: string
  questionId: string
  quizId: string
  skipped: boolean
  studentAnswer?: Array<number>
  studentId: string
}

export type CompleteChoiceQuestionResult = Either<
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | QuizNotFound
  | QuizNotStarted
  | SubQuizAnswered
  | SubQuizNotFound,
  CompleteChoiceQuestionPayload
>

export interface ICompleteChoiceQuestionUseCase {
  execute(
    args: CompleteChoiceQuestionArgs,
  ): Promise<CompleteChoiceQuestionResult>
}

type CompleteChoiceQuestionPayload =
  | {
      expectedResponse: Array<number>
      isValidResponse: false
      studentAnswer: Array<number>
    }
  | {
      isValidResponse: true
    }
