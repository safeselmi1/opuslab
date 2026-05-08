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
import { IGetCompletedSuperSkillUseCase } from "./i-get-completed-super-skill-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompletedSuperSkillController {
  constructor(
    @Inject(UseCases.getCompletedSuperSkill)
    private readonly getCompletedSuperSkillUseCase: IGetCompletedSuperSkillUseCase,
  ) {}

  @Get(
    `${Routes.paths}/:pathId/${Routes.superSkills}/:superSkillId/${Routes.completed}`,
  )
  async getCompletedSuperSkill(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("superSkillId", ValidateMongoId) superSkillId: string,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const completedSuperSkill =
      await this.getCompletedSuperSkillUseCase.execute({
        pathId,
        studentId,
        superSkillId,
      })

    if (completedSuperSkill.isLeft()) {
      const { code, message, status } = completedSuperSkill.error
      throw new HttpException({ code, message }, status)
    }

    return { completedSuperSkill: completedSuperSkill.value }
  }
}
