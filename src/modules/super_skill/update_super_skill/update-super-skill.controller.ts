import {
  Body,
  Controller,
  HttpException,
  Inject,
  Param,
  Put,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IUpdateSuperSkillUseCase } from "./i-update-super-skill-use-case"
import { UpdateSuperSkillArgs } from "./update-super-skill-args"

@Controller(Routes.superSkills)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class UpdateSuperSkillController {
  constructor(
    @Inject(UseCases.updateSuperSkill)
    private readonly updateSkillUseCase: IUpdateSuperSkillUseCase,
  ) {}

  @Put(":superSkillId")
  async getSuperSkill(
    @Param("superSkillId", ValidateMongoId) superSkillId: string,
    @Body() args: UpdateSuperSkillArgs,
  ) {
    const updatedSuperSkill = await this.updateSkillUseCase.execute({
      ...args,
      superSkillId,
    })

    if (updatedSuperSkill.isLeft()) {
      const { code, message, status } = updatedSuperSkill.error
      throw new HttpException({ code, message }, status)
    }

    return updatedSuperSkill.value
  }
}
