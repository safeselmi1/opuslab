import { Controller, Get, Inject, Param, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IGetCheckpointUseCase } from "./i-get-checkpoint-use-case"

@Controller(Routes.checkpoints)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator, Role.admin))
export class GetCheckpointController {
  constructor(
    @Inject(UseCases.getCheckpoint)
    private readonly getCheckpointUseCase: IGetCheckpointUseCase,
  ) {}

  @Get(":checkpointId")
  async getCheckpoint(
    @Param("checkpointId", ValidateMongoId) checkpointId: string,
  ) {
    const checkpoint = await this.getCheckpointUseCase.execute(checkpointId)

    if (checkpoint.isLeft()) {
      const { code, message, status } = checkpoint.error
      throw new HttpException({ code, message }, status)
    }

    return { checkpoint: checkpoint.value }
  }
}
