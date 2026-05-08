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
import { IGetCompletedSkillUseCase } from "./i-get-completed-skill-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompletedSkillController {
  constructor(
    @Inject(UseCases.getCompletedSkill)
    private readonly getCompletedSkillUseCase: IGetCompletedSkillUseCase,
  ) {}

  @Get(`${Routes.paths}/:pathId/${Routes.skills}/:skillId/${Routes.completed}`)
  async getCompletedSkill(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("skillId", ValidateMongoId) skillId: string,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const completedSkill = await this.getCompletedSkillUseCase.execute({
      pathId,
      skillId,
      studentId,
    })

    if (completedSkill.isLeft()) {
      const { code, message, status } = completedSkill.error
      throw new HttpException({ code, message }, status)
    }

    return { completedSkill: completedSkill.value }
  }
}
