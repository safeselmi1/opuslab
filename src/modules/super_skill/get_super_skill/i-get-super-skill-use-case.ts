import { Either } from "../../../utils/either"
import { SuperSkillNotFound } from "../../../utils/types"
import { SuperSkillDTO } from "../config/super-skill.dto"

export type GetSuperSkillResult = Either<SuperSkillNotFound, SuperSkillDTO>

export interface IGetSuperSkillUseCase {
  execute(superSkillId: string): Promise<GetSuperSkillResult>
}
