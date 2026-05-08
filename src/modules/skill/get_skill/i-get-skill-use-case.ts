import { Either } from "../../../utils/either"
import { SkillNotFound } from "../../../utils/types"
import { SkillDTO } from "../config/skill.dto"

export type GetSkillResult = Either<SkillNotFound, SkillDTO>

export interface IGetSkillUseCase {
  execute(skillId: string): Promise<GetSkillResult>
}
