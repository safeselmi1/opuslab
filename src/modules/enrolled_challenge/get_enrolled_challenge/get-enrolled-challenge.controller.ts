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
import { IGetEnrolledChallengeUseCase } from "./i-get-enrolled-challenge-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class GetEnrolledChallengeController {
  constructor(
    @Inject(UseCases.getEnrolledChallenge)
    private readonly getEnrolledChallengeUseCase: IGetEnrolledChallengeUseCase,
  ) {}

  @Get(`${Routes.challenges}/:challengeId/enrolled`)
  async getEnrolledChallenge(
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("challengeId", ValidateMongoId) challengeId: string,
  ) {
    const challenge = await this.getEnrolledChallengeUseCase.execute({
      challengeId,
      studentId,
    })

    if (challenge.isLeft()) {
      const { code, message, status } = challenge.error
      throw new HttpException({ code, message }, status)
    }

    return { enrolledChallenge: challenge.value }
  }
}
