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
import { IGetCheckpointMetadataUseCase } from "./i-get-checkpoint-metadata-use-case"

// TODO: add paths/:pathId to the route

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompletedCheckpointController {
  constructor(
    @Inject(UseCases.getCheckpointMetadata)
    private readonly getCheckpointMetadataUseCase: IGetCheckpointMetadataUseCase,
  ) {}

  @Get(`${Routes.checkpoints}/:checkpointId/${Routes.metadata}`)
  async getCheckpointMetadata(
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("checkpointId", ValidateMongoId) checkpointId: string,
  ) {
    const checkpointMetadata = await this.getCheckpointMetadataUseCase.execute({
      checkpointId,
      studentId,
    })

    if (checkpointMetadata.isLeft()) {
      const { code, message, status } = checkpointMetadata.error
      throw new HttpException({ code, message }, status)
    }

    return { checkpointMetadata: checkpointMetadata.value }
  }
}
