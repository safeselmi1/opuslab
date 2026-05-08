import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  FollowUpSessionPendingOrOngoing,
  PathItemAlreadyCompleted,
  PathNotEnrolled,
  PathNotFound,
  PreviousItemNotCompleted,
  QuizNotFound,
  SuccessMessage,
} from "../../../utils/types"

export interface IStartQuizUseCase {
  execute(args: StartQuizArgs): Promise<StartQuizResult>
}

export type StartQuizArgs = {
  pathId: string
  quizId: string
  studentId: string
}

export type StartQuizResult = Either<
  | EntityNotInPath
  | FollowUpSessionPendingOrOngoing
  | PathItemAlreadyCompleted
  | PathNotEnrolled
  | PathNotFound
  | PreviousItemNotCompleted
  | QuizNotFound,
  SuccessMessage
>
