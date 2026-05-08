import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  SkillNotFound,
  SkillNotStarted,
  UserNotFound,
} from "../../../utils/types"
import { SkillDTO } from "../../skill/config/skill.dto"

export type GetSkillArgs = {
  pathId: string
  skillId: string
  studentId: string
}

export type GetSkillResult = Either<
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | SkillNotFound
  | SkillNotStarted
  | UserNotFound,
  SkillDTO
>

export interface IGetSkillDetailsUseCase {
  execute(args: GetSkillArgs): Promise<GetSkillResult>
}
