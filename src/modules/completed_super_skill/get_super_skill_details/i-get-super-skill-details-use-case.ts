import { Either } from "../../../utils/either"
import {
  EntityNotInPath,
  PathNotEnrolled,
  PathNotFound,
  SuperSkillNotFound,
  SuperSkillNotStarted,
  UserNotFound,
} from "../../../utils/types"
import { SuperSkillDTO } from "../../super_skill/config/super-skill.dto"

export type GetSuperSkillArgs = {
  pathId: string
  studentId: string
  superSkillId: string
}

export type GetSuperSkillResult = Either<
  | EntityNotInPath
  | PathNotEnrolled
  | PathNotFound
  | SuperSkillNotFound
  | SuperSkillNotStarted
  | UserNotFound,
  SuperSkillDTO
>

export interface IGetSuperSkillDetailsUseCase {
  execute(args: GetSuperSkillArgs): Promise<GetSuperSkillResult>
}
