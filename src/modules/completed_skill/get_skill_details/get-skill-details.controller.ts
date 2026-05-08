import {
  Body,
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
import { IGetSkillDetailsUseCase } from "./i-get-skill-details-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompletedSkillController {
  constructor(
    @Inject(UseCases.getSkillDetails)
    private readonly getCompletedSkillUseCase: IGetSkillDetailsUseCase,
  ) {}

  @Get(`${Routes.paths}/:pathId/${Routes.skills}/:skillId`)
  async getSkill(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("skillId", ValidateMongoId) skillId: string,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const skill = await this.getCompletedSkillUseCase.execute({
      pathId,
      skillId,
      studentId,
    })

    if (skill.isLeft()) {
      const { code, message, status } = skill.error
      throw new HttpException({ code, message }, status)
    }

    return { skill: skill.value }
  }
}
