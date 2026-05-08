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
import { IGetCheckpointDetailsUseCase } from "./i-get-checkpoint-details-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompletedCheckpointController {
  constructor(
    @Inject(UseCases.getCheckpointDetails)
    private readonly getCompletedCheckpointUseCase: IGetCheckpointDetailsUseCase,
  ) {}

  @Get(`${Routes.paths}/:pathId/${Routes.checkpoints}/:checkpointId`)
  async getCheckpoint(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("checkpointId", ValidateMongoId) checkpointId: string,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const checkpoint = await this.getCompletedCheckpointUseCase.execute({
      checkpointId,
      pathId,
      studentId,
    })

    if (checkpoint.isLeft()) {
      const { code, message, status } = checkpoint.error
      throw new HttpException({ code, message }, status)
    }

    return { checkpoint: checkpoint.value }
  }
}
