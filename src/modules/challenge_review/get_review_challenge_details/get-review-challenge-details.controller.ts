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
import { IGetReviewChallengeDetailsUseCase } from "./i-get-review-challenge-details-use-case"

@Controller(Routes.reviews)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetReviewChallengeDetailsController {
  constructor(
    @Inject(UseCases.getReviewChallengeDetails)
    private readonly getChallengeUseCase: IGetReviewChallengeDetailsUseCase,
  ) {}

  @Get(`${Routes.challenges}/:challengeId/${Routes.details}`)
  async getReviewChallenge(
    @Body("userId", ValidateMongoId) instructorId: string,
    @Param("challengeId", ValidateMongoId) challengeId: string,
  ) {
    const challenge = await this.getChallengeUseCase.execute({
      challengeId,
      instructorId,
    })

    if (challenge.isLeft()) {
      const { code, message, status } = challenge.error
      throw new HttpException({ code, message }, status)
    }

    return { challenge: challenge.value }
  }
}
