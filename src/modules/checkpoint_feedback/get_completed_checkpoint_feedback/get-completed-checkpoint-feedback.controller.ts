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
import { IGetCompletedCheckpointFeedbackUseCase } from "./i-get-completed-checkpoint-feedback-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class GetCompletedCheckpointFeedbackController {
  constructor(
    @Inject(UseCases.getCompletedCheckpointFeedback)
    private readonly getCompletedCheckpointFeedbackUseCase: IGetCompletedCheckpointFeedbackUseCase,
  ) {}
  @Get(
    `${Routes.paths}/:pathId/${Routes.checkpoints}/:checkpointId/${Routes.completed}/${Routes.feedback}`,
  )
  async getCompletedCheckpointFeedback(
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("checkpointId", ValidateMongoId) checkpointId: string,
  ) {
    const completedCheckpointFeedback =
      await this.getCompletedCheckpointFeedbackUseCase.execute({
        checkpointId,
        pathId,
        studentId,
      })

    if (completedCheckpointFeedback.isLeft()) {
      const { code, message, status } = completedCheckpointFeedback.error
      throw new HttpException({ code, message }, status)
    }

    return { completedCheckpointFeedback: completedCheckpointFeedback.value }
  }
}
