import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  SkillNotFound,
  SkillNotStarted,
} from "../../../utils/types"
import { CompletedSkillDTO } from "../config/completed-skill.dto"

export type GetCompletedSkillArgs = {
  pathId: string
  skillId: string
  studentId: string
}

export type GetCompletedSkillResult = Either<
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | SkillNotFound
  | SkillNotStarted,
  CompletedSkillDTO
>

export interface IGetCompletedSkillUseCase {
  execute(args: GetCompletedSkillArgs): Promise<GetCompletedSkillResult>
}
