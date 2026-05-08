import { Either } from "../../../utils/either"
import { SuperSkillNotFound, UserNotFound } from "../../../utils/types"
import { SuperSkillDTO } from "../../super_skill/config/super-skill.dto"

export type GetSuperSkillMetadataArgs = {
  studentId: string
  superSkillId: string
}

export type GetSuperSkillMetadataResult = Either<
  SuperSkillNotFound | UserNotFound,
  SuperSkillMetadata
>

export interface IGetSuperSkillMetadataUseCase {
  execute(args: GetSuperSkillMetadataArgs): Promise<GetSuperSkillMetadataResult>
}

type SuperSkillMetadata = Omit<SuperSkillDTO, "contentFileURL">
