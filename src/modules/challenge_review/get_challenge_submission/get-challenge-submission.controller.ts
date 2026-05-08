import {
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
import { IGetChallengeSubmissionUseCase } from "./i-get-challenge-submission-use-case"

@Controller(Routes.reviews)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetChallengeSubmissionController {
  constructor(
    @Inject(UseCases.getChallengeSubmission)
    private readonly getChallengeSubmissionUseCase: IGetChallengeSubmissionUseCase,
  ) {}

  @Get(`/${Routes.students}/:studentId/${Routes.challenges}/:challengeId`)
  async getChallengeSubmission(
    @Param("studentId", ValidateMongoId) studentId: string,
    @Param("challengeId", ValidateMongoId) challengeId: string,
  ) {
    const challengeSubmission =
      await this.getChallengeSubmissionUseCase.execute({
        challengeId,
        studentId,
      })

    if (challengeSubmission.isLeft()) {
      const { code, message, status } = challengeSubmission.error
      throw new HttpException({ code, message }, status)
    }

    return { challengeSubmission: challengeSubmission.value }
  }
}
