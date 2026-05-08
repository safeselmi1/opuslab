import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ISkillRepo } from "../config/i-skill.repo"
import { Skill } from "../config/skill.domain"
import { SkillDTO } from "../config/skill.dto"
import { GetSkillResult, IGetSkillUseCase } from "./i-get-skill-use-case"

@Injectable()
export class GetSkillUseCase implements IGetSkillUseCase {
  constructor(
    @Inject(Repos.skill) private readonly skillRepo: ISkillRepo,
    @Inject(Mappers.skill)
    private readonly skillMapper: IMapper<Skill, SkillDTO>,
    private readonly translator: Translator,
  ) {}

  async execute(skillId: string): Promise<GetSkillResult> {
    const skill = await this.skillRepo.getById({ skillId })

    if (!skill)
      return Left.create({
        code: "skill_not_found" as const,
        message: await this.translator.t("common.errors.skill_does_not_exist"),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedSkill = this.skillMapper.toDTO(skill)
    return Right.create(mappedSkill)
  }
}
