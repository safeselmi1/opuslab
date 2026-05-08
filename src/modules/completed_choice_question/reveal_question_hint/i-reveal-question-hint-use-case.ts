import { HttpStatus } from "@nestjs/common"

import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  QuizNotFound,
  QuizNotStarted,
  ScoreInsufficient,
  SubQuizAnswered,
  SubQuizNotFound,
  SuccessMessage,
} from "../../../utils/types"

export interface IRevealQuestionHintUseCase {
  execute(args: RevealQuestionHintArgs): Promise<RevealQuestionHintResult>
}

export type RevealQuestionHintArgs = {
  pathId: string
  questionId: string
  quizId: string
  studentId: string
}

export type RevealQuestionHintResult = Either<
  | AllHintsRevealed
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | QuizNotFound
  | QuizNotStarted
  | ScoreInsufficient
  | SubQuizAnswered
  | SubQuizNotFound,
  SuccessMessage
>

type AllHintsRevealed = {
  code: "all_hints_revealed"
  message: string
  status: HttpStatus.BAD_REQUEST
}
