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
import { IStartCheckpointUseCase } from "./i-start-checkpoint-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class StartCheckpointController {
  constructor(
    @Inject(UseCases.startCheckpoint)
    private readonly startCheckpointUseCase: IStartCheckpointUseCase,
  ) {}

  @Post(
    `${Routes.paths}/:pathId/${Routes.checkpoints}/:checkpointId/${Routes.completed}`,
  )
  async startCheckpoint(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("checkpointId", ValidateMongoId) checkpointId: string,
    @Body("userId", ValidateMongoId) studentId: string,
    @Res() res: Response,
  ) {
    const completedNode = await this.startCheckpointUseCase.execute({
      checkpointId,
      pathId,
      studentId,
    })

    if (completedNode.isLeft()) {
      const { code, message, status } = completedNode.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(completedNode.value)
  }
}
