import {
  Controller,
  Get,
  HttpException,
  Inject,
  Param,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IGetSkillUseCase } from "./i-get-skill-use-case"

@Controller(Routes.skills)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class GetSkillController {
  constructor(
    @Inject(UseCases.getSkill)
    private readonly getSkillUseCase: IGetSkillUseCase,
  ) {}

  @Get(":skillId")
  async getSkill(@Param("skillId", ValidateMongoId) skillId: string) {
    const skill = await this.getSkillUseCase.execute(skillId)

    if (skill.isLeft()) {
      const { code, message, status } = skill.error
      throw new HttpException({ code, message }, status)
    }

    return { skill: skill.value }
  }
}
