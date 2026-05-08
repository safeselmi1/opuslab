import {
  Body,
  Controller,
  HttpStatus,
  Inject,
  Post,
  Res,
  UseGuards,
} from "@nestjs/common"
import { Response } from "express"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { CreateSuperSkillArgs } from "./create-super-skill.args"
import { ICreateSuperSkillUseCase } from "./i-create-super-skill-use-case"

@Controller(Routes.superSkills)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class CreateSuperSkillController {
  constructor(
    @Inject(UseCases.createSuperSkill)
    private readonly createSuperSkillUseCase: ICreateSuperSkillUseCase,
  ) {}

  @Post()
  async createSuperSkill(
    @Body() args: CreateSuperSkillArgs,
    @Res() res: Response,
  ) {
    const createdSuperSkill = await this.createSuperSkillUseCase.execute(args)
    if (createdSuperSkill.isRight())
      return res.status(HttpStatus.CREATED).json(createdSuperSkill.value)
  }
}
