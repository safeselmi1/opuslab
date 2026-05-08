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
import { IStartChallengeUseCase } from "./i-start-challenge-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class StartChallengeController {
  constructor(
    @Inject(UseCases.startChallenge)
    private readonly startChallengeUseCase: IStartChallengeUseCase,
  ) {}

  @Post(`${Routes.challenges}/:challengeId/${Routes.enrolled}`)
  async startChallenge(
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("challengeId", ValidateMongoId) challengeId: string,
    @Res() res: Response,
  ) {
    const startedChallenge = await this.startChallengeUseCase.execute({
      challengeId,
      studentId,
    })

    if (startedChallenge.isLeft()) {
      const { code, message, status } = startedChallenge.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(startedChallenge.value)
  }
}
