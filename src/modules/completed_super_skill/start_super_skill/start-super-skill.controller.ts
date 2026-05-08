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
import { IStartSuperSkillUseCase } from "./i-start-super-skill-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class StartSuperSkillController {
  constructor(
    @Inject(UseCases.startSuperSkill)
    private readonly startSuperSkillUseCase: IStartSuperSkillUseCase,
  ) {}

  @Post(
    `${Routes.paths}/:pathId/${Routes.superSkills}/:superSkillId/${Routes.completed}`,
  )
  async startSuperSkill(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("superSkillId", ValidateMongoId) superSkillId: string,
    @Body("userId", ValidateMongoId) studentId: string,
    @Res() res: Response,
  ) {
    const startedNode = await this.startSuperSkillUseCase.execute({
      pathId,
      studentId,
      superSkillId,
    })

    if (startedNode.isLeft()) {
      const { code, message, status } = startedNode.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(startedNode.value)
  }
}
