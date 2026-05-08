import {
  Body,
  Controller,
  HttpException,
  Inject,
  Param,
  Patch,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IUploadCheckpointUseCase } from "./i-upload-checkpoint-use-case"
import { UploadCheckpointArgs } from "./upload-checkpoint-args"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class UploadCheckpointController {
  constructor(
    @Inject(UseCases.uploadCheckpoint)
    private readonly completeCheckpointUseCase: IUploadCheckpointUseCase,
  ) {}

  @Patch(
    `${Routes.paths}/:pathId/${Routes.checkpoints}/:checkpointId/${Routes.completed}`,
  )
  async completeCheckpoint(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("checkpointId", ValidateMongoId) checkpointId: string,
    @Body("userId", ValidateMongoId) studentId: string,
    @Body() args: UploadCheckpointArgs,
  ) {
    const uploadedCheckpoint = await this.completeCheckpointUseCase.execute({
      ...args,
      checkpointId,
      pathId,
      studentId,
    })

    if (uploadedCheckpoint.isLeft()) {
      const { code, message, status } = uploadedCheckpoint.error
      throw new HttpException({ code, message }, status)
    }

    return uploadedCheckpoint.value
  }
}
