import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathItemAlreadyCompleted,
  PathNotEnrolled,
  PathNotFound,
  SuccessMessage,
  SuperSkillNotFound,
  SuperSkillNotStarted,
} from "../../../utils/types"

export type CompleteSuperSkillArgs = {
  pathId: string
  studentId: string
  superSkillId: string
}

export type CompleteSuperSkillResult = Either<
  | EntityNotInPath
  | PathItemAlreadyCompleted
  | PathNotEnrolled
  | PathNotFound
  | SuperSkillNotFound
  | SuperSkillNotStarted,
  SuccessMessage
>

export interface ICompleteSuperSkillUseCase {
  execute(args: CompleteSuperSkillArgs): Promise<CompleteSuperSkillResult>
}
