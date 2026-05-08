import { Body, Controller, Inject, Param, Put, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IUpdateCheckpointUseCase } from "./i-update-checkpoint-use-case"
import { UpdateCheckpointArgs } from "./update-checkpoint-args"

@Controller(Routes.checkpoints)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class UpdateCheckpointController {
  constructor(
    @Inject(UseCases.updateCheckpoint)
    private readonly updateCheckpointUseCase: IUpdateCheckpointUseCase,
  ) {}

  @Put(":checkpointId")
  async updateCheckpoint(
    @Param("checkpointId", ValidateMongoId) checkpointId: string,
    @Body() args: UpdateCheckpointArgs,
  ) {
    const updatedCheckpoint = await this.updateCheckpointUseCase.execute({
      ...args,
      checkpointId,
    })

    if (updatedCheckpoint.isLeft()) {
      const { code, message, status } = updatedCheckpoint.error
      throw new HttpException({ code, message }, status)
    }

    return updatedCheckpoint.value
  }
}
