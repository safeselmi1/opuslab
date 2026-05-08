import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  FollowUpSessionPendingOrOngoing,
  PathItemAlreadyCompleted,
  PathNotEnrolled,
  PathNotFound,
  PreviousItemNotCompleted,
  SuccessMessage,
  SuperSkillNotFound,
} from "../../../utils/types"

export interface IStartSuperSkillUseCase {
  execute(args: StartSuperSkillArgs): Promise<StartSuperSkillResult>
}

export type StartSuperSkillArgs = {
  pathId: string
  studentId: string
  superSkillId: string
}

export type StartSuperSkillResult = Either<
  | EntityNotInPath
  | FollowUpSessionPendingOrOngoing
  | PathItemAlreadyCompleted
  | PathNotEnrolled
  | PathNotFound
  | PreviousItemNotCompleted
  | SuperSkillNotFound,
  SuccessMessage
>
