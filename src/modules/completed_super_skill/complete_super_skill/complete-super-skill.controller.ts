import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  Patch,
  Res,
  UseGuards,
} from "@nestjs/common"
import { Response } from "express"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { ICompleteSuperSkillUseCase } from "./i-complete-super-skill-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompleteSuperSkillController {
  constructor(
    @Inject(UseCases.completeSuperSkill)
    private readonly completeSuperSkillUseCase: ICompleteSuperSkillUseCase,
  ) {}

  @Patch(
    `${Routes.paths}/:pathId/${Routes.superSkills}/:superSkillId/${Routes.completed}`,
  )
  async completeSuperSkill(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("superSkillId", ValidateMongoId) superSkillId: string,
    @Body("userId", ValidateMongoId) studentId: string,
    @Res() res: Response,
  ) {
    const completedNode = await this.completeSuperSkillUseCase.execute({
      pathId,
      studentId,
      superSkillId,
    })

    if (completedNode.isLeft()) {
      const { code, message, status } = completedNode.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(completedNode.value)
  }
}
