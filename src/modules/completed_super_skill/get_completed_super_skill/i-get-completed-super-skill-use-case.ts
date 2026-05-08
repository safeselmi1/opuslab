import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  SuperSkillNotFound,
  SuperSkillNotStarted,
} from "../../../utils/types"
import { CompletedSuperSkillDTO } from "../config/completed-super-skill.dto"

export type GetCompletedSuperSkillArgs = {
  pathId: string
  studentId: string
  superSkillId: string
}

export type GetCompletedSuperSkillResult = Either<
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | SuperSkillNotFound
  | SuperSkillNotStarted,
  CompletedSuperSkillDTO
>

export interface IGetCompletedSuperSkillUseCase {
  execute(
    args: GetCompletedSuperSkillArgs,
  ): Promise<GetCompletedSuperSkillResult>
}
