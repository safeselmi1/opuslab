import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathItemAlreadyCompleted,
  PathNotEnrolled,
  PathNotFound,
  SkillNotFound,
  SkillNotStarted,
  SuccessMessage,
} from "../../../utils/types"

export type CompleteSkillArgs = {
  pathId: string
  skillId: string
  studentId: string
}

export type CompleteSkillResult = Either<
  | EntityNotInPath
  | PathItemAlreadyCompleted
  | PathNotEnrolled
  | PathNotFound
  | SkillNotFound
  | SkillNotStarted,
  SuccessMessage
>

export interface ICompleteSkillUseCase {
  execute(args: CompleteSkillArgs): Promise<CompleteSkillResult>
}
