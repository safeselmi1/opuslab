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
import { IUpdateSkillUseCase } from "./i-update-skill-use-case"
import { UpdateSkillArgs } from "./update-skill-args"

@Controller(Routes.skills)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class UpdateSkillController {
  constructor(
    @Inject(UseCases.updateSkill)
    private readonly updateSkillUseCase: IUpdateSkillUseCase,
  ) {}

  @Put(":skillId")
  async getSkill(
    @Param("skillId", ValidateMongoId) skillId: string,
    @Body() args: UpdateSkillArgs,
  ) {
    const updatedSkill = await this.updateSkillUseCase.execute({
      ...args,
      skillId,
    })

    if (updatedSkill.isLeft()) {
      const { code, message, status } = updatedSkill.error
      throw new HttpException({ code, message }, status)
    }

    return updatedSkill.value
  }
}
