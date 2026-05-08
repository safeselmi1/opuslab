import {
  Body,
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
import { IGetCompletedCheckpointUseCase } from "./i-get-completed-checkpoint-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompletedCheckpointController {
  constructor(
    @Inject(UseCases.getCompletedCheckpoint)
    private readonly getCompletedCheckpointUseCase: IGetCompletedCheckpointUseCase,
  ) {}

  @Get(
    `${Routes.paths}/:pathId/${Routes.checkpoints}/:checkpointId/${Routes.completed}`,
  )
  async getCompletedCheckpoint(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("checkpointId", ValidateMongoId) checkpointId: string,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const completedCheckpoint =
      await this.getCompletedCheckpointUseCase.execute({
        checkpointId,
        pathId,
        studentId,
      })

    if (completedCheckpoint.isLeft()) {
      const { code, message, status } = completedCheckpoint.error
      throw new HttpException({ code, message }, status)
    }

    return { completedCheckpoint: completedCheckpoint.value }
  }
}
