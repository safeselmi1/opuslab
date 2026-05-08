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
import { IGetChallengeMetadataUseCase } from "./i-get-challenge-metadata-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class GetChallengeMetadataController {
  constructor(
    @Inject(UseCases.getChallengeMetadata)
    private readonly getChallengeMetadataUseCase: IGetChallengeMetadataUseCase,
  ) {}

  @Get(`${Routes.challenges}/:challengeId/metadata`)
  async getChallengeMetadata(
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("challengeId", ValidateMongoId) challengeId: string,
  ) {
    const challenge = await this.getChallengeMetadataUseCase.execute({
      challengeId,
      studentId,
    })

    if (challenge.isLeft()) {
      const { code, message, status } = challenge.error
      throw new HttpException({ code, message }, status)
    }

    return { challengeMetadata: challenge.value }
  }
}
