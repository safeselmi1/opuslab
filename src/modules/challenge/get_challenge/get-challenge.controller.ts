import { Controller, Get, Inject, Param, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IGetChallengeUseCase } from "./i-get-challenge-use-case"

@Controller(Routes.challenges)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class GetChallengeController {
  constructor(
    @Inject(UseCases.getChallenge)
    private readonly getChallengeUseCase: IGetChallengeUseCase,
  ) {}

  @Get(":challengeId")
  async updateChallenge(
    @Param("challengeId", ValidateMongoId) challengeId: string,
  ) {
    const updatedChallenge = await this.getChallengeUseCase.execute(challengeId)

    if (updatedChallenge.isLeft()) {
      const { code, message, status } = updatedChallenge.error
      throw new HttpException({ code, message }, status)
    }

    return { challenge: updatedChallenge.value }
  }
}
