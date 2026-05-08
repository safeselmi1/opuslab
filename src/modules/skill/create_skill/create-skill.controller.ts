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
import { CreateSkillArgs } from "./create-skill.args"
import { ICreateSkillUseCase } from "./i-create-skill-use-case"

@Controller(Routes.skills)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class CreateSkillController {
  constructor(
    @Inject(UseCases.createSkill)
    private readonly createSkillUseCase: ICreateSkillUseCase,
  ) {}

  @Post()
  async createSkill(@Body() args: CreateSkillArgs, @Res() res: Response) {
    const createdSkill = await this.createSkillUseCase.execute(args)
    if (createdSkill.isRight())
      return res.status(HttpStatus.CREATED).json(createdSkill.value)
  }
}
