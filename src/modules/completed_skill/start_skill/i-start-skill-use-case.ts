import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  FollowUpSessionPendingOrOngoing,
  PathItemAlreadyCompleted,
  PathNotEnrolled,
  PathNotFound,
  PreviousItemNotCompleted,
  SkillNotFound,
  SuccessMessage,
} from "../../../utils/types"

export interface IStartSkillUseCase {
  execute(args: StartSkillArgs): Promise<StartSkillResult>
}

export type StartSkillArgs = {
  pathId: string
  skillId: string
  studentId: string
}

export type StartSkillResult = Either<
  | EntityNotInPath
  | FollowUpSessionPendingOrOngoing
  | PathItemAlreadyCompleted
  | PathNotEnrolled
  | PathNotFound
  | PreviousItemNotCompleted
  | SkillNotFound,
  SuccessMessage
>
