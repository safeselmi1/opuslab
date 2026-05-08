import { Controller, Get, Inject, Query, UseGuards } from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListChallengesUseCase } from "./i-list-challenges-use-case"
import { ListChallengesQuery } from "./list-challenges-query"

@Controller(Routes.challenges)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class ListChallengesController {
  constructor(
    @Inject(UseCases.listChallenges)
    private readonly listChallengesUseCase: IListChallengesUseCase,
  ) {}

  @Get()
  async listChallenges(@Query() query: ListChallengesQuery) {
    const challenges = await this.listChallengesUseCase.execute(query)
    if (challenges.isRight()) return { challenges: challenges.value }
  }
}
