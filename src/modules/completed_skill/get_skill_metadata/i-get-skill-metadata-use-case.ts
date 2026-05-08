import { Either } from "../../../utils/either"
import { SkillNotFound, UserNotFound } from "../../../utils/types"
import { SkillDTO } from "../../skill/config/skill.dto"

export type GetSkillMetadataArgs = {
  skillId: string
  studentId: string
}

export type GetSkillMetadataResult = Either<
  SkillNotFound | UserNotFound,
  SkillMetadata
>

export interface IGetSkillMetadataUseCase {
  execute(args: GetSkillMetadataArgs): Promise<GetSkillMetadataResult>
}

type SkillMetadata = Omit<SkillDTO, "contentFileURL">
