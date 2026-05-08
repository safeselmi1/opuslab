import {
  Body,
  Controller,
  HttpStatus,
  Inject,
  Post,
  Res,
  UseGuards,
} from "@nestjs/common"
import { Response } from "express"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { CreateChallengeArgs } from "./create-challenge-args"
import { ICreateChallengeUseCase } from "./i-create-challenge-use-case"

@Controller(Routes.challenges)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class CreateChallengeController {
  constructor(
    @Inject(UseCases.createChallenge)
    private readonly createChallengeUseCase: ICreateChallengeUseCase,
  ) {}

  @Post()
  async createChallenge(
    @Body() args: CreateChallengeArgs,
    @Res() res: Response,
  ) {
    const createdChallenge = await this.createChallengeUseCase.execute(args)

    if (createdChallenge.isRight())
      return res
        .status(HttpStatus.CREATED)
        .json({ createdChallenge: createdChallenge.value })
  }
}
