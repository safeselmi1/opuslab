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
import { IListChallengeSubmissionsUseCase } from "./i-list-challenge-submissions-use-case"

@Controller(Routes.reviews)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListChallengeSubmissionsController {
  constructor(
    @Inject(UseCases.listChallengeSubmissions)
    private readonly listReviewChallengesUseCase: IListChallengeSubmissionsUseCase,
  ) {}

  @Get(`${Routes.challenges}/:challengeId/${Routes.submissions}`)
  async listChallengeEnrollments(
    @Param("challengeId", ValidateMongoId) challengeId: string,
  ) {
    const challengeSubmissions =
      await this.listReviewChallengesUseCase.execute(challengeId)

    if (challengeSubmissions.isLeft()) {
      const { code, message, status } = challengeSubmissions.error
      throw new HttpException({ code, message }, status)
    }

    return { challengeSubmissions: challengeSubmissions.value }
  }
}
