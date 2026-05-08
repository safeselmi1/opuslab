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
import { IUploadChallengeUseCase } from "./i-upload-challenge-use-case"
import { UploadChallengeArgs } from "./upload-challenge-args"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class UploadChallengeController {
  constructor(
    @Inject(UseCases.uploadChallenge)
    private readonly uploadChallengeUseCase: IUploadChallengeUseCase,
  ) {}

  @Patch(`${Routes.challenges}/:challengeId/${Routes.enrolled}`)
  async uploadChallenge(
    @Body() args: UploadChallengeArgs,
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("challengeId", ValidateMongoId) challengeId: string,
  ) {
    const uploadedChallenge = await this.uploadChallengeUseCase.execute({
      ...args,
      challengeId,
      studentId,
    })

    if (uploadedChallenge.isLeft()) {
      const { code, message, status } = uploadedChallenge.error
      throw new HttpException({ code, message }, status)
    }

    return uploadedChallenge.value
  }
}
