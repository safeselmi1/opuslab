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
import { IGetSuperSkillUseCase } from "./i-get-super-skill-use-case"

@Controller(Routes.superSkills)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class GetSuperSkillController {
  constructor(
    @Inject(UseCases.getSuperSkill)
    private readonly getSuperSkillUseCase: IGetSuperSkillUseCase,
  ) {}

  @Get(":superSkillId")
  async getSuperSkill(
    @Param("superSkillId", ValidateMongoId) superSkillId: string,
  ) {
    const superSkill = await this.getSuperSkillUseCase.execute(superSkillId)

    if (superSkill.isLeft()) {
      const { code, message, status } = superSkill.error
      throw new HttpException({ code, message }, status)
    }

    return { superSkill: superSkill.value }
  }
}
