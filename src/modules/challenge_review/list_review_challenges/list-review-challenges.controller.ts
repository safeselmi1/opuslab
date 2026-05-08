import {
  Controller,
  Get,
  HttpException,
  Inject,
  Query,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListReviewChallengesUseCase } from "./i-list-review-challenges-use-case"
import { ListReviewChallengeQuery } from "./list-review-challenges-query"

@Controller(Routes.reviews)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListReviewChallengesController {
  constructor(
    @Inject(UseCases.listReviewChallenges)
    private readonly listReviewChallengesUseCase: IListReviewChallengesUseCase,
  ) {}

  @Get(Routes.challenges)
  async listReviewChallenges(@Query() query: ListReviewChallengeQuery) {
    const challenges = await this.listReviewChallengesUseCase.execute(query)

    if (challenges.isLeft()) {
      const { code, message, status } = challenges.error
      throw new HttpException({ code, message }, status)
    }

    return { challenges: challenges.value }
  }
}
