import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ISkillRepo } from "../../skill/config/i-skill.repo"
import { Skill } from "../../skill/config/skill.domain"
import { SkillDTO } from "../../skill/config/skill.dto"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  GetSkillMetadataArgs,
  GetSkillMetadataResult,
  IGetSkillMetadataUseCase,
} from "./i-get-skill-metadata-use-case"

@Injectable()
export class GetSkillMetadataUseCase implements IGetSkillMetadataUseCase {
  constructor(
    @Inject(Repos.skill) private readonly skillRepo: ISkillRepo,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Mappers.skill)
    private readonly skillMapper: IMapper<Skill, SkillDTO>,
    private readonly translator: Translator,
  ) {}

  async execute(args: GetSkillMetadataArgs): Promise<GetSkillMetadataResult> {
    const existingUser = await this.userRepo.getById(args.studentId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingSkill = await this.skillRepo.getById({
      language: existingUser.preferredLanguage,
      skillId: args.skillId,
    })

    if (!existingSkill)
      return Left.create({
        code: "skill_not_found" as const,
        message: await this.translator.t("common.errors.skill_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedSkill = this.skillMapper.toDTO(existingSkill)
    return Right.create({ ...mappedSkill, contentFileURL: undefined })
  }
}
