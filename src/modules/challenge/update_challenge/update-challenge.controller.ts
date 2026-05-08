import { Body, Controller, Inject, Param, Put, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IUpdateChallengeUseCase } from "./i-update-challenge-use-case"
import { UpdateChallengeArgs } from "./update-challenge-args"

@Controller(Routes.challenges)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class UpdateChallengeController {
  constructor(
    @Inject(UseCases.updateChallenge)
    private readonly updateChallengeUseCase: IUpdateChallengeUseCase,
  ) {}

  @Put(":challengeId")
  async updateChallenge(
    @Body() args: UpdateChallengeArgs,
    @Param("challengeId", ValidateMongoId) challengeId: string,
  ) {
    const updatedChallenge = await this.updateChallengeUseCase.execute({
      challengeId,
      ...args,
    })

    if (updatedChallenge.isLeft()) {
      const { code, message, status } = updatedChallenge.error
      throw new HttpException({ code, message }, status)
    }
    return updatedChallenge.value
  }
}
