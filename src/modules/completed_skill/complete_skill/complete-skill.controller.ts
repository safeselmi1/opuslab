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
import { ICompleteSkillUseCase } from "./i-complete-skill-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompletedSkillController {
  constructor(
    @Inject(UseCases.completeSkill)
    private readonly completeSkillUseCase: ICompleteSkillUseCase,
  ) {}

  @Patch(
    `${Routes.paths}/:pathId/${Routes.skills}/:skillId/${Routes.completed}`,
  )
  async completeSkill(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("skillId", ValidateMongoId) skillId: string,
    @Body("userId", ValidateMongoId) studentId: string,
    @Res() res: Response,
  ) {
    const completedNode = await this.completeSkillUseCase.execute({
      pathId,
      skillId,
      studentId,
    })

    if (completedNode.isLeft()) {
      const { code, message, status } = completedNode.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(completedNode.value)
  }
}
