import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  Post,
  Res,
  UseGuards,
} from "@nestjs/common"
import { Response } from "express"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IStartSkillUseCase } from "./i-start-skill-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class StartSkillController {
  constructor(
    @Inject(UseCases.startSkill)
    private readonly startSkillUseCase: IStartSkillUseCase,
  ) {}

  @Post(`${Routes.paths}/:pathId/${Routes.skills}/:skillId/${Routes.completed}`)
  async startSkill(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("skillId", ValidateMongoId) skillId: string,
    @Body("userId", ValidateMongoId) studentId: string,
    @Res() res: Response,
  ) {
    const startedNode = await this.startSkillUseCase.execute({
      pathId,
      skillId,
      studentId,
    })

    if (startedNode.isLeft()) {
      const { code, message, status } = startedNode.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(startedNode.value)
  }
}
