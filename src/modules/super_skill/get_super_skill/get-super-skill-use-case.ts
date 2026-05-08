import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ISuperSkillRepo } from "../config/i-super-skill.repo"
import { SuperSkill } from "../config/super-skill.domain"
import { SuperSkillDTO } from "../config/super-skill.dto"
import {
  GetSuperSkillResult,
  IGetSuperSkillUseCase,
} from "./i-get-super-skill-use-case"

@Injectable()
export class GetSuperSkillUseCase implements IGetSuperSkillUseCase {
  constructor(
    @Inject(Mappers.superSkill)
    private readonly superSkillMapper: IMapper<SuperSkill, SuperSkillDTO>,
    @Inject(Repos.superSkill) private readonly superSkillRepo: ISuperSkillRepo,
    private readonly translator: Translator,
  ) {}

  async execute(superSkillId: string): Promise<GetSuperSkillResult> {
    const superSkill = await this.superSkillRepo.getById({ superSkillId })

    if (!superSkill)
      return Left.create({
        code: "super_skill_not_found" as const,
        message: await this.translator.t(
          "common.errors.super_skill_does_not_exist",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedSuperSkill = this.superSkillMapper.toDTO(superSkill)
    return Right.create(mappedSuperSkill)
  }
}
