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
import { IGetSuperSkillDetailsUseCase } from "./i-get-super-skill-details-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompletedSuperSkillController {
  constructor(
    @Inject(UseCases.getSuperSkillDetails)
    private readonly getCompletedSuperSkillUseCase: IGetSuperSkillDetailsUseCase,
  ) {}

  @Get(`${Routes.paths}/:pathId/${Routes.superSkills}/:superSkillId`)
  async getSuperSkill(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("superSkillId", ValidateMongoId) superSkillId: string,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const superSkill = await this.getCompletedSuperSkillUseCase.execute({
      pathId,
      studentId,
      superSkillId,
    })

    if (superSkill.isLeft()) {
      const { code, message, status } = superSkill.error
      throw new HttpException({ code, message }, status)
    }

    return { superSkill: superSkill.value }
  }
}
