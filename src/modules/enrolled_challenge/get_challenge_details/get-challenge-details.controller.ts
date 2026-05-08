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
import { IGetChallengeDetailsUseCase } from "./i-get-challenge-details-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class GetChallengeDetailsController {
  constructor(
    @Inject(UseCases.getChallengeDetails)
    private readonly getChallengeDetailsUseCase: IGetChallengeDetailsUseCase,
  ) {}

  @Get(`${Routes.challenges}/:challengeId`)
  async getChallengeDetails(
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("challengeId", ValidateMongoId) challengeId: string,
  ) {
    const challenge = await this.getChallengeDetailsUseCase.execute({
      challengeId,
      studentId,
    })

    if (challenge.isLeft()) {
      const { code, message, status } = challenge.error
      throw new HttpException({ code, message }, status)
    }

    return { challenge: challenge.value }
  }
}
